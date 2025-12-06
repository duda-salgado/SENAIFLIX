import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home">
      <div className="home-hero">
        <div className="container">
          <h1 className="home-title">Bem-vindo ao SenaiFlix</h1>
          <p className="home-subtitle">
            Sua plataforma educacional completa para aprender programação
          </p>
          <p className="home-description">
            Aprenda C, Python e JavaScript com aulas estruturadas, vídeos do YouTube
            incorporados e exercícios práticos para consolidar seu conhecimento.
          </p>
          {!isAuthenticated ? (
            <div className="home-actions">
              <Link to="/register" className="btn btn-primary">
                Começar Agora
              </Link>
              <Link to="/login" className="btn btn-secondary">
                Já tenho conta
              </Link>
            </div>
          ) : (
            <div className="home-actions">
              <Link to="/cursos/C" className="btn btn-primary">
                Explorar Cursos
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="home-courses">
        <div className="container">
          <h2 className="section-title">Cursos Disponíveis</h2>
          <div className="courses-grid">
            <div className="course-card">
              <h3>C</h3>
              <p>
                Aprenda a linguagem C do zero, desde conceitos básicos até estruturas
                avançadas de dados.
              </p>
              {isAuthenticated ? (
                <Link to="/cursos/C" className="btn btn-primary">
                  Acessar Curso
                </Link>
              ) : (
                <Link to="/register" className="btn btn-primary">
                  Cadastre-se para Acessar
                </Link>
              )}
            </div>

            <div className="course-card">
              <h3>Python</h3>
              <p>
                Domine Python, uma das linguagens mais versáteis e populares do
                mercado.
              </p>
              {isAuthenticated ? (
                <Link to="/cursos/Python" className="btn btn-primary">
                  Acessar Curso
                </Link>
              ) : (
                <Link to="/register" className="btn btn-primary">
                  Cadastre-se para Acessar
                </Link>
              )}
            </div>

            <div className="course-card">
              <h3>JavaScript</h3>
              <p>
                Aprenda JavaScript, a linguagem essencial para desenvolvimento web
                moderno.
              </p>
              {isAuthenticated ? (
                <Link to="/cursos/JavaScript" className="btn btn-primary">
                  Acessar Curso
                </Link>
              ) : (
                <Link to="/register" className="btn btn-primary">
                  Cadastre-se para Acessar
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

