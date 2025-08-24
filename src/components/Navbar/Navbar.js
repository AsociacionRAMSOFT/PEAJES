import React from 'react';
import './Navbar.css';
import logoMab from '../../uploads/logo/RyQ.png';

// Recibe la nueva prop 'activeView'
const Navbar = ({ isLoggedIn, handleLogout, handleLoginClick, navigateTo, activeView }) => {

  const handleNavClick = (e, view) => {
    e.preventDefault();
    navigateTo(view);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={logoMab} alt="Logo MAB" />
      </div>
      <ul className="navbar-links">
        {/* Añadimos una clase 'active' si la vista actual coincide con el enlace */}
        <li className={activeView === 'inicio' ? 'active' : ''}>
            <a href="#inicio" onClick={(e) => handleNavClick(e, 'inicio')}>Inicio</a>
        </li>
        <li className={activeView === 'camaras' ? 'active' : ''}>
            <a href="#camaras" onClick={(e) => handleNavClick(e, 'camaras')}>Cámaras</a>
        </li>
        <li className={activeView === 'videos' ? 'active' : ''}>
            <a href="#videos" onClick={(e) => handleNavClick(e, 'videos')}>Videos</a>
        </li>
        <li className={activeView === 'archivo' ? 'active' : ''}>
            <a href="#archivo" onClick={(e) => handleNavClick(e, 'archivo')}>Archivo</a>
        </li>
        <li className={activeView === 'contactos' ? 'active' : ''}>
            <a href="#contactos" onClick={(e) => handleNavClick(e, 'contactos')}>Contactos</a>
        </li>
      </ul>
      <div className="navbar-auth">
        {isLoggedIn ? (
          <button onClick={handleLogout} className="auth-button logout">Cerrar Sesión</button>
        ) : (
          <button onClick={handleLoginClick} className="auth-button">Iniciar Sesión</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;