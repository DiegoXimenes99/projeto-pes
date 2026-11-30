<div align="center">
  <img src="img/logo-pes.png" alt="Logo do Projeto Esperança Solidária" width="140" />

  # Projeto Esperança Solidária — PES

  **Solidariedade que aproxima pessoas e transforma comunidades.**

  [🌐 Acessar o site](https://diegoximenes99.github.io/projeto-pes/) ·
  [📦 Ver o repositório](https://github.com/DiegoXimenes99/projeto-pes)
</div>

---

## Sobre o projeto

O **Projeto Esperança Solidária (PES)** é uma página demonstrativa de uma iniciativa social que conecta doadores, voluntários e comunidades. O site apresenta as ações do projeto e reúne recursos interativos para mostrar como campanhas solidárias podem ser organizadas.

## O que você encontra no site

- **Campanha de doações:** acompanhe uma meta e simule contribuições.
- **Necessidades prioritárias:** marque os itens que podem ser atendidos.
- **Voluntariado:** conheça as áreas de atuação e experimente o cadastro demonstrativo.
- **Agradecimento:** preencha os dados para preparar uma mensagem de agradecimento.
- **Indicadores e gráficos:** visualize dados ilustrativos sobre as ações do projeto.
- **Top doadores:** cartões com nomes e valores fictícios, usados apenas como demonstração.
- **Layout responsivo:** navegação adaptada para celulares e computadores.

> **Nota:** este projeto é uma demonstração de interface. Doações, indicadores, ranking e cadastros não representam transações reais nem são enviados para um serviço ou banco de dados.

## Tecnologias

- HTML, CSS e JavaScript
- [Vue 3](https://vuejs.org/) para interatividade
- [Tailwind CSS](https://tailwindcss.com/) 3.4, compilado para um arquivo CSS estático
- Fonte Poppins e bibliotecas servidas localmente para reduzir dependências externas
- Manifesto PWA e service worker para recursos de instalação e cache

## Como executar localmente

Para executar o PWA e o Service Worker, sirva os arquivos por HTTP. Com Node.js instalado, instale as dependências de desenvolvimento e gere o CSS do Tailwind:

```bash
npm install
npm run build:css
python -m http.server 8000
```

Depois, acesse <http://localhost:8000>. Reexecute `npm run build:css` quando adicionar ou remover classes do Tailwind.

## Autor

**Diego Paiva Batista**

---

<div align="center">
  Feito com 💚 para inspirar solidariedade.
</div>
