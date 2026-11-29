import { useState, useEffect } from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaTimes,
} from "react-icons/fa";
import type { Projeto } from "../../types/portfolio";

interface CardProjetoProps {
  projeto: Projeto;
}

export function CardProjeto({ projeto }: CardProjetoProps) {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [modalAberto, setModalAberto] = useState(false);

  const totalImagens = projeto.imagens.length;
  const temVariasImagens = totalImagens > 1;

  function imagemAnterior() {
    setIndiceAtual((prev) => (prev === 0 ? totalImagens - 1 : prev - 1));
  }

  function proximaImagem() {
    setIndiceAtual((prev) => (prev === totalImagens - 1 ? 0 : prev + 1));
  }

  function abrirModal() {
    setIndiceAtual(0);
    setModalAberto(true);
  }

  useEffect(() => {
    if (!modalAberto) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setModalAberto(false);
      if (e.key === "ArrowLeft" && temVariasImagens) imagemAnterior();
      if (e.key === "ArrowRight" && temVariasImagens) proximaImagem();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalAberto, temVariasImagens, totalImagens]);

  return (
    <>
      <article
        className={`card-projeto ${projeto.emBreve ? "card-em-breve" : ""}`}
        onClick={!projeto.emBreve ? abrirModal : undefined}
      >
        <div className="card-thumb">
          <img src={projeto.imagens[0]} alt={projeto.titulo} loading="lazy" />

          {projeto.emBreve ? (
            <span className="badge-telas badge-em-breve">Em breve</span>
          ) : (
            <span className="badge-telas">
              <FaExpand />{" "}
              {temVariasImagens ? `${totalImagens} telas` : "Ver detalhes"}
            </span>
          )}
        </div>

        <div className="card-body">
          <h3>{projeto.titulo}</h3>
          <p className="card-desc">{projeto.descricao}</p>

          <div className="card-tags">
            {projeto.tecnologias.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>

          <div className="card-acoes" onClick={(e) => e.stopPropagation()}>
            {projeto.githubUrl && (
              <a
                href={projeto.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Código no GitHub de ${projeto.titulo}`}
              >
                <FaGithub />
              </a>
            )}
            {projeto.deployUrl && (
              <a
                href={projeto.deployUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Abrir ${projeto.titulo} no ar`}
              >
                <FaExternalLinkAlt />
              </a>
            )}
          </div>
        </div>
      </article>

      {modalAberto && (
        <div
          className="modal-overlay"
          onClick={() => setModalAberto(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Detalhes de ${projeto.titulo}`}
        >
          <div className="modal-conteudo" onClick={(e) => e.stopPropagation()}>
            <div className="modal-topo">
              <span className="modal-titulo">
                {projeto.titulo}
                {temVariasImagens && ` (${indiceAtual + 1} / ${totalImagens})`}
              </span>

              <button
                type="button"
                className="modal-fechar"
                onClick={() => setModalAberto(false)}
                aria-label="Fechar visualização"
              >
                <FaTimes />
              </button>
            </div>

            <div className="modal-imagem-wrapper">
              <img
                src={projeto.imagens[indiceAtual]}
                alt={`${projeto.titulo} - tela ${indiceAtual + 1}`}
                className="modal-imagem"
              />

              {temVariasImagens && (
                <>
                  <button
                    type="button"
                    className="carrossel-btn carrossel-prev"
                    onClick={imagemAnterior}
                    aria-label="Imagem anterior"
                  >
                    <FaChevronLeft />
                  </button>

                  <button
                    type="button"
                    className="carrossel-btn carrossel-next"
                    onClick={proximaImagem}
                    aria-label="Próxima imagem"
                  >
                    <FaChevronRight />
                  </button>

                  <div className="carrossel-dots">
                    {projeto.imagens.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        className={`carrossel-dot ${index === indiceAtual ? "ativo" : ""}`}
                        onClick={() => setIndiceAtual(index)}
                        aria-label={`Ir para tela ${index + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="modal-detalhes">
              <p>{projeto.descricao}</p>

              <div className="modal-rodape">
                <div className="card-tags">
                  {projeto.tecnologias.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="modal-links">
                  {projeto.githubUrl && (
                    <a
                      href={projeto.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secundario"
                    >
                      <FaGithub /> GitHub
                    </a>
                  )}
                  {projeto.deployUrl && (
                    <a
                      href={projeto.deployUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primario"
                    >
                      <FaExternalLinkAlt /> Ver no ar
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
