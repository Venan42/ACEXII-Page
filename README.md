# ACEX I, II e III: Guardião da Mata

Site que reúne os materiais produzidos nas disciplinas ACEX I, ACEX II e ACEX III, atividades curriculares de extensão do Bacharelado em Sistemas de Informação do IFBA, campus Vitória da Conquista.

## Objetivo

O projeto de extensão leva o ensino de programação e de desenvolvimento de jogos a estudantes de escolas públicas de ensino médio. O eixo prático é o **Guardião da Mata**, um jogo de plataforma 2D inspirado no folclore brasileiro, em que o jogador controla o Curupira.

A página concentra em um só lugar os documentos, slides, materiais didáticos, fotos, relatos e repositórios de código das três edições.

## Seções

| Seção | Âncora | Conteúdo |
| --- | --- | --- |
| Início | `#home` | Apresentação da extensão e do jogo |
| ACEX I: Documentos | `#acex1-pdfs` | Slides, documentação técnica, relatório final preliminar e documento de conceito e design |
| ACEX I: Fotos | `#acex1-fotos` | Galeria com 7 fotos legendadas |
| ACEX II | `#acex2` | Material didático e link para o projeto em GameMaker |
| ACEX III: Documentos | `#acex3-documentos` | Slides, plano de ensino, material didático e documentação da fase 7 |
| ACEX III: Fotos | `#acex3-fotos` | Galeria com 15 fotos legendadas |
| ACEX III: Relatos | `#acex3-relatos` | Relatos de integrantes da equipe |
| Repositórios | `#repositorios` | Códigos-fonte das três edições e tecnologias utilizadas |

## Acessibilidade

O botão flutuante no canto inferior direito abre um painel com estas opções:

- **Tamanho da fonte:** aumentar, diminuir ou restaurar, de 80% a 140% do tamanho padrão.
- **Alto contraste:** troca as cores do site por preto, branco e amarelo.
- **Imagens em preto e branco:** exibe as fotos e as miniaturas dos PDFs em tons de cinza.

As preferências ficam salvas no navegador (`localStorage`) e são reaplicadas na próxima visita. O painel fecha com a tecla <kbd>Esc</kbd> ou com um clique fora dele.

A página também conta com:

- textos alternativos e legendas nas fotos das galerias;
- rótulos nos botões do painel e no link de voltar ao topo;
- avisos para leitores de tela quando uma opção de acessibilidade muda;
- foco visível nos botões de acessibilidade durante a navegação por teclado.

## Tecnologias

- HTML5, CSS3 e JavaScript, sem framework nem etapa de build.
- [PDF.js 3.11.174](https://mozilla.github.io/pdf.js/), carregado por CDN, para gerar as miniaturas dos PDFs.

## Estrutura do projeto

```text
.
├── index.html              # Conteúdo e seções da página
├── assets/
│   ├── css/
│   │   └── style.css       # Estilos, responsividade e temas de acessibilidade
│   ├── img/
│   │   ├── acex-I/         # Fotos da ACEX I
│   │   └── acex-III/       # Fotos da ACEX III e identidade visual da coruja
│   └── pdfs/
│       ├── acex-I/
│       ├── acex-II/
│       └── acex-III/
└── scripts/
    └── script.js           # Menu, miniaturas dos PDFs e acessibilidade
```

## Como visualizar

Clone o repositório e inicie um servidor local. O exemplo usa Python 3, mas qualquer servidor de arquivos estáticos funciona.

```bash
git clone https://github.com/Venan42/ACEXII-Page.git
cd ACEXII-Page
python3 -m http.server 8000
```

Depois, acesse <http://localhost:8000>.

Também é possível abrir o `index.html` direto no navegador, mas as miniaturas dos PDFs podem não aparecer. Elas também dependem de conexão com a internet, por causa do CDN.

## Como adicionar conteúdo

- **Documento:** coloque o PDF na pasta da edição em `assets/pdfs/` e copie um bloco `<article class="game-card">` na seção correspondente. A miniatura é gerada a partir do link com a classe `pdf-link`.
- **Foto:** coloque a imagem na pasta da edição em `assets/img/` e copie um bloco `<figure class="gallery-item">`, preenchendo o `alt` e a legenda.
- **Relato:** copie um bloco `<article class="game-card relato-card">` na seção de relatos da ACEX III.

## Repositórios relacionados

- [ACEX I](https://github.com/Gabs-jg/ACEX): Python e Pygame
- [ACEX II](https://github.com/JLFChagas/accex2-gamemaker): GameMaker
- [ACEX III](https://github.com/eduardoberlink/ACEX-3): Python e Pygame

## Equipe do site

Vinícius, Helen e André, da equipe de Multimeios.
