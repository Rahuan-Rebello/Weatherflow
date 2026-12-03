# WeatherFlow

Aplicação meteorológica com dados reais da Open-Meteo.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## Sobre o projeto

Projeto pessoal de portfólio desenvolvido com HTML, CSS e JavaScript puro, sem necessidade de instalação de dependências ou compilação.

Praticar consumo de APIs REST, programação assíncrona e visualização de dados climáticos.

## Funcionalidades

- Pesquisa de cidades e seleção de resultados
- Temperatura, sensação térmica, umidade e vento
- Previsão para sete dias
- Gráfico de temperaturas
- Geolocalização opcional e cidades favoritas
- Interface responsiva para computadores e dispositivos móveis.

## Demonstração

[Acessar o projeto](https://rahuan-rebello.github.io/Weatherflow/)

A demonstração online poderá ser acessada pelo GitHub Pages após a publicação.

## Tecnologias e conceitos

- HTML5 — estrutura da interface.
- CSS3 — estilização e responsividade.
- JavaScript — lógica e interações.
- Conceitos aplicados: Fetch API, async/await, JSON, Canvas, Geolocation API e LocalStorage.

## Estrutura do projeto

```text
weatherflow/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── .editorconfig
├── .nojekyll
└── README.md
```

## Como executar localmente

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no VS Code.
3. Execute o comando abaixo no terminal (requer Python instalado) ou utilize a extensão Live Server.

```bash
python -m http.server 8000
```

Acesse [http://localhost:8000](http://localhost:8000).


## Observações e limitações

A cidade inicial é Curitiba. A aplicação depende de internet e dos serviços de previsão e geocodificação da [Open-Meteo](https://open-meteo.com/). A geolocalização exige permissão e contexto seguro (HTTPS ou localhost). Os favoritos são locais. Consulte os termos e a atribuição da API antes de uso comercial.

## Autor

**Rahuan Rebello** — projeto pessoal de portfólio em Engenharia da Computação.
