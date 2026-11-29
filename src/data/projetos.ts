import type { Projeto } from "../types/portfolio";
import nexo1 from "../assets/nexo1.png";
import nexo2 from "../assets/nexo2.png";
import nexo3 from "../assets/nexo3.png";
import nexo4 from "../assets/nexo4.png";
import site1 from "../assets/site1.png";
import site2 from "../assets/site2.png";
import site4 from "../assets/site4.png";
import site5 from "../assets/site5.png";

export const PROJETOS: Projeto[] = [
  // Dentro do array PROJETOS:
  {
    id: "cf-ar-condicionado",
    titulo: "CF Ar Condicionado",
    descricao:
      "Site comercial em produção desenvolvido do zero, com layout responsivo, formulário de orçamento e infraestrutura de domínio e e-mail corporativo.",
    imagens: [site1, site2, site4, site5],
    tecnologias: ["React", "React Router", "JavaScript", "Vercel"],
    deployUrl: "https://cfarcondicionado.com.br",
  },
  {
    id: "nexo-assist",
    titulo: "Nexo Assist — Service Desk com IA",
    descricao:
      "Plataforma de suporte de TI onde o cliente relata o problema via chatbot com IA, que gera o resumo automático e escala o chamado para a fila de atendimento humano.",
    imagens: [nexo3, nexo4, nexo1, nexo2],
    tecnologias: ["React", "TypeScript", "Material UI", "API REST", "IA"],
    githubUrl: "https://github.com/gustavociriaco1",
  },
  {
    id: "dashboard-analytics",
    titulo: "Dashboard de Gestão",
    descricao:
      "Painel analítico interativo com indicadores em tempo real, gráficos dinâmicos, filtros avançados e integração com API REST.",
    imagens: [
      "https://placehold.co/600x340/0f1624/6366f1?text=Dashboard+%E2%80%A2+Em+Breve",
    ],
    tecnologias: ["React", "TypeScript", "Material UI", "Python"],
    emBreve: true,
  },
];
