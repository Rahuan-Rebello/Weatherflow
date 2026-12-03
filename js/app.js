// WeatherFlow — lógica e interações da aplicação.
const $ = s => document.querySelector(s);
let active, seq = 0, favs = JSON.parse(localStorage.getItem('wf-favs') || '[]');
const describe = c => c === 0 ? ['☀', 'Céu limpo'] : c <= 3 ? ['⛅', 'Parcialmente nublado'] : c <= 48 ? ['≋', 'Neblina'] : c <= 67 ? ['🌧', 'Chuva'] : c <= 77 ? ['❄', 'Neve'] : c <= 82 ? ['🌦', 'Pancadas'] : c <= 86 ? ['❄', 'Pancadas de neve'] : ['⛈', 'Trovoadas'];
function renderFavs() {
    $('#favorites').replaceChildren();
    favs.forEach(f => {
        const b = document.createElement('button');
        b.className = 'secondary';
        b.textContent = f.name;
        b.onclick = () => load(f);
        const x = document.createElement('button');
        x.className = 'secondary';
        x.textContent = '×';
        x.setAttribute('aria-label', 'Remover ' + f.name);
        x.onclick = () => {
            favs = favs.filter(v => v.name !== f.name);
            localStorage.setItem('wf-favs', JSON.stringify(favs));
            renderFavs();
        };
        $('#favorites').append(b, x);
    });
}
async function load(place) {
    const ticket = ++seq;
    $('#status').textContent = 'Consultando previsão…';
    try {
        const q = new URLSearchParams({
            latitude: place.latitude, longitude: place.longitude, current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m', daily: 'weather_code,temperature_2m_max,temperature_2m_min', timezone: 'auto', forecast_days: '7'
        });
        const r = await fetch('https://api.open-meteo.com/v1/forecast?' + q);
        if (!r.ok)
            throw Error();
        const d = await r.json();
        if (ticket !== seq)
            return;
        active = place;
        const c = d.current, w = describe(c.weather_code);
        $('#place').textContent = place.name;
        $('#temp').textContent = Math.round(c.temperature_2m) + '°C';
        $('#symbol').textContent = w[0];
        $('#condition').textContent = w[1];
        $('#current').className = 'card weather section ' + (c.weather_code === 0 ? 'clear' : c.weather_code >= 51 ? 'rain' : '');
        $('#metrics').innerHTML = [['Sensação', c.apparent_temperature + ' °C'], ['Umidade', c.relative_humidity_2m + '%'], ['Vento', c.wind_speed_10m + ' km/h']].map(([k, v]) => `<div><small>${k}</small><div class="big" style="font-size:1.6rem">${v}</div></div>`).join('');
        $('#days').innerHTML = d.daily.time.map((t, i) => `<div class="card day"><small>${new Date(t + 'T12:00:00').toLocaleDateString('pt-BR', {
            weekday: 'short', day: 'numeric'
        })}</small><div style="font-size:1.8rem">${describe(d.daily.weather_code[i])[0]}</div><strong>${Math.round(d.daily.temperature_2m_max[i])}°</strong> / ${Math.round(d.daily.temperature_2m_min[i])}°</div>`).join('');
        $('#current').hidden = false;
        $('#forecast').hidden = false;
        draw(d.daily);
        $('#status').textContent = 'Previsão carregada · Horário local da cidade.';
    }
    catch {
        if (ticket === seq)
            $('#status').textContent = 'Não foi possível consultar a API. Verifique sua conexão e tente novamente.';
    }
}
function draw(d) {
    const c = $('#chart'), ctx = c.getContext('2d'), w = c.width, h = c.height, lo = Math.min(...d.temperature_2m_min) - 2, hi = Math.max(...d.temperature_2m_max) + 2;
    ctx.clearRect(0, 0, w, h);
    for (const [a, color] of [[d.temperature_2m_max, '#fbbf24'], [d.temperature_2m_min, '#7dd3fc']]) {
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 4;
        ctx.beginPath();
        a.forEach((v, i) => {
            const x = 45 + i * (w - 90) / 6, y = 20 + (hi - v) / (hi - lo) * (h - 50);
            i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        });
        ctx.stroke();
        ctx.font = '17px system-ui';
        a.forEach((v, i) => ctx.fillText(Math.round(v) + '°', 35 + i * (w - 90) / 6, 15 + (hi - v) / (hi - lo) * (h - 50)));
    }
}
$('#search').onsubmit = async (e) => {
    e.preventDefault();
    const ticket = ++seq;
    $('#status').textContent = 'Buscando cidades…';
    $('#matches').replaceChildren();
    try {
        const r = await fetch('https://geocoding-api.open-meteo.com/v1/search?count=5&language=pt&name=' + encodeURIComponent($('#city').value.trim()));
        if (!r.ok)
            throw Error();
        const d = await r.json();
        if (ticket !== seq)
            return;
        if (!d.results?.length) {
            $('#status').textContent = 'Nenhuma cidade encontrada.';
            return;
        }
        $('#status').textContent = 'Selecione a cidade desejada.';
        d.results.forEach(v => {
            const p = {
                name: [v.name, v.admin1, v.country].filter(Boolean).join(', '), latitude: v.latitude, longitude: v.longitude
            };
            const b = document.createElement('button');
            b.className = 'secondary';
            b.textContent = p.name;
            b.onclick = () => {
                $('#matches').replaceChildren();
                load(p);
            };
            $('#matches').append(b);
        });
    }
    catch {
        $('#status').textContent = 'Falha na pesquisa.';
    }
};
$('#geo').onclick = () => {
    if (!navigator.geolocation) {
        $('#status').textContent = 'Localização indisponível.';
        return;
    }
    navigator.geolocation.getCurrentPosition(p => load({
        name: 'Minha localização', latitude: p.coords.latitude, longitude: p.coords.longitude
    }), () => $('#status').textContent = 'Localização não autorizada ou indisponível.');
};
$('#save').onclick = () => {
    if (active && !favs.some(f => f.name === active.name)) {
        favs.push(active);
        localStorage.setItem('wf-favs', JSON.stringify(favs));
        renderFavs();
    }
};
renderFavs();
load({
    name: 'Curitiba, Paraná, Brasil', latitude: -25.43, longitude: -49.27
});
