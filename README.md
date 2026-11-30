# Portfólio — Gustavo Ciriaco

Aplicação web desenvolvida em **React + TypeScript** para apresentar meus projetos em produção, serviços de desenvolvimento e experiência como Desenvolvedor Full Stack.

🔗 **Deploy em produção:** [portfolio-gustavo-eight.vercel.app](https://portfolio-gustavo-eight.vercel.app/)

![Preview Desktop](./.github/assets/preview-desktop.png)

---

## Decisões Técnicas e Arquitetura

Este projeto foi estruturado priorizando manutenibilidade, performance e zero dependências desnecessárias:

- **Desacoplamento de dados e interface:** Conteúdos dinâmicos (projetos, serviços e stack) ficam isolados em `src/data/` com tipagem estrita em `src/types/`, facilitando a escalabilidade sem alterar componentes visuais.
- **Galeria e Modal nativos (Zero Libs):** O carrossel e o lightbox dos projetos foram construídos apenas com hooks nativos do React (`useState`, `useEffect`), evitando o peso de bibliotecas externas no bundle final.
- **Acessibilidade e UX:** Suporte a navegação por teclado no modal (`←`, `→` e `Esc`), atributos `aria-label` em controles interativos, deep linking nativo via âncoras (`#`) e cópia de e-mail para a área de transferência com feedback visual.
- **Responsividade Mobile-First:** Layout fluido com CSS Grid e Flexbox validado até viewports estreitos (`320px`) sem overflow horizontal.
- **SEO e Compartilhamento:** Metadados Open Graph e favicon SVG customizado configurados no `index.html`.

---

## Visualização

|               Galeria de Projetos (Modal)                |                     Versão Mobile                     |
| :------------------------------------------------------: | :---------------------------------------------------: |
| ![Modal de Projetos](./.github/assets/preview-modal.png) | ![Versão Mobile](./.github/assets/preview-mobile.png) |

---

## Stack Utilizada

- **Core:** React, TypeScript, Vite
- **Estilização:** CSS3 (Custom Properties, Grid, Flexbox)
- **Ícones:** React Icons
- **Infraestrutura:** Git, GitHub e Deploy Contínuo via Vercel

---

## Estrutura de Pastas

```text
src/
├── assets/             # Imagens otimizadas e prints dos projetos
├── components/
│   ├── layout/         # Estrutura fixa (Header, Footer)
│   ├── sections/       # Seções da landing page (Início, Sobre, Projetos, Serviços, Contato)
│   └── ui/             # Componentes reutilizáveis (CardProjeto, TituloSecao)
├── data/               # Camada de dados tipados
├── styles/             # Design tokens e estilização global
└── types/              # Contratos e interfaces TypeScript
```
