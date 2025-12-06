import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          SenaiFlix
        </Link>
        <div className="navbar-menu">
          {isAuthenticated ? (
            <>
              <Link to="/cursos/C" className="navbar-link">
                C
              </Link>
              <Link to="/cursos/Python" className="navbar-link">
                Python
              </Link>
              <Link to="/cursos/JavaScript" className="navbar-link">
                JavaScript
              </Link>
              {user?.role === 'admin' && (
                <Link to="/admin" className="navbar-link">
                  Admin
                </Link>
              )}
              <span className="navbar-user">Olá, {user?.name}</span>
              <button onClick={handleLogout} className="btn btn-secondary">
                Sair
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">
                Entrar
              </Link>
              <Link to="/register" className="btn btn-primary">
                Cadastrar
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

