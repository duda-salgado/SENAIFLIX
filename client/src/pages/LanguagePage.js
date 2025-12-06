import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import AulaCard from '../components/AulaCard';
import './LanguagePage.css';

const LanguagePage = () => {
  const { language } = useParams();
  const [aulas, setAulas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAulas();
  }, [language]);

  const fetchAulas = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/content/${language}`);
      setAulas(response.data.aulas);
      setError('');
    } catch (err) {
      setError('Erro ao carregar aulas. Tente novamente mais tarde.');
      console.error('Erro ao buscar aulas:', err);
    } finally {
      setLoading(false);
    }
  };

  const languageNames = {
    C: 'C',
    Python: 'Python',
    JavaScript: 'JavaScript'
  };

  if (loading) {
    return (
      <div className="language-page">
        <div className="container">
          <div className="loading">Carregando aulas...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="language-page">
        <div className="container">
          <div className="message message-error">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="language-page">
      <div className="container">
        <h1 className="language-title">Curso de {languageNames[language] || language}</h1>
        <p className="language-description">
          Explore as aulas abaixo e aprenda {languageNames[language] || language} do zero ao
          avançado.
        </p>

        {aulas.length === 0 ? (
          <div className="message message-info">
            Nenhuma aula disponível para esta linguagem.
          </div>
        ) : (
          <div className="aulas-grid">
            {aulas.map((aula) => (
              <AulaCard key={aula.id} aula={aula} language={language} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LanguagePage;

