import { useState } from "react";
import {
  FaArrowRight,
  FaPaperPlane,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaCheck,
  FaCode,
} from "react-icons/fa";
import fotoPerfil from "../../assets/foto-sem-fundo.png";

export function Inicio() {
  const [copiado, setCopiado] = useState(false);

  function copiarEmail() {
    navigator.clipboard.writeText("gustavociriaco5@hotmail.com");
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }

  return (
    <section id="inicio" className="inicio">
      <div className="container inicio-grid">
        <div className="inicio-texto">
          <span className="badge-ola">Olá, eu sou</span>

          <h1>
            Gustavo
            <span className="texto-gradiente">Ciriaco</span>
          </h1>

          <p className="subtitulo">
            Desenvolvedor Full Stack<span className="cursor">|</span>
          </p>

          <p className="bio">
            Desenvolvedor focado em criar aplicações web modernas, responsivas e
            performáticas utilizando React, TypeScript e Python.
          </p>

          <div className="acoes">
            <a href="#projetos" className="btn-primario">
              Ver Projetos <FaArrowRight />
            </a>
            <a href="#contato" className="btn-secundario">
              Entrar em Contato <FaPaperPlane />
            </a>
          </div>

          <div className="redes">
            <a
              href="https://github.com/gustavociriaco1"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/gustavo-ciriaco"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <button
              type="button"
              onClick={copiarEmail}
              aria-label="Copiar e-mail"
              title={
                copiado
                  ? "E-mail copiado!"
                  : "Copiar gustavociriaco5@hotmail.com"
              }
              className="btn-rede"
            >
              {copiado ? <FaCheck color="#4ade80" /> : <FaEnvelope />}
            </button>
          </div>
        </div>

        <div className="inicio-foto-wrapper">
          <div className="foto-aura" />
          <div className="foto-dots" />

          <div className="icone-flutuante">
            <FaCode />
          </div>

          <img
            src={fotoPerfil}
            alt="Gustavo Ciriaco - Desenvolvedor Full Stack"
            className="foto-perfil"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
