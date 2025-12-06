import React, { useState } from 'react';
import './AulaCard.css';

const AulaCard = ({ aula, language }) => {
  const [showFullText, setShowFullText] = useState(false);

  if (!aula.embedUrl) {
    return (
      <div className="aula-card">
        <div className="message message-error">
          Link do YouTube inválido ou não encontrado para esta aula.
        </div>
      </div>
    );
  }

  return (
    <div className="aula-card">
      <div className="aula-header">
        <h2 className="aula-title">{aula.nome}</h2>
      </div>

      <div className="aula-video">
        <iframe
          width="100%"
          height="400"
          src={aula.embedUrl}
          title={aula.nome}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      {aula.texto && (
        <div className="aula-texto">
          <h3>Explicação</h3>
          <div
            className={`aula-texto-content ${showFullText ? 'expanded' : ''}`}
            dangerouslySetInnerHTML={{
              __html: aula.texto.replace(/\n/g, '<br />')
            }}
          />
          {aula.texto.length > 200 && (
            <button
              className="btn-text-toggle"
              onClick={() => setShowFullText(!showFullText)}
            >
              {showFullText ? 'Ver menos' : 'Ver mais'}
            </button>
          )}
        </div>
      )}

      {aula.exercicio && (
        <div className="aula-exercicio">
          <h3>Exercício Sugerido</h3>
          <div
            className="aula-exercicio-content"
            dangerouslySetInnerHTML={{
              __html: aula.exercicio.replace(/\n/g, '<br />')
            }}
          />
        </div>
      )}
    </div>
  );
};

export default AulaCard;

