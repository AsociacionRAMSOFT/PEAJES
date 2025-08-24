import React from 'react';
import './Footer.css';
import logoMab from '../../uploads/logo/RyQ.png'; // Reutilizamos el logo que ya importaste

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Columna del Logo y Redes Sociales */}
        <div className="footer-column logo-column">
          <img src={logoMab} alt="Logo R&Q Ingeniería" className="footer-logo" />
          <div className="social-links">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">in /ryq_ingenieria</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">@ryqingenieria</a>
          </div>
        </div>

        {/* Columnas de Información */}
        <div className="footer-column">
          <h4>Oficina Central</h4>
          <p>
            José Miguel Claro Nº578, <br />
            Providencia, Santiago <br />
            consultora@ryq.cl <br />
            +562 2339 1700
          </p>
        </div>
        <div className="footer-column">
          <h4>Sucursal Calama</h4>
          <p>
            Sitio Nº 8 Camino Chiu <br />
            Chiu Sector Puerto Seco, <br />
            Calama
          </p>
        </div>
        <div className="footer-column">
          <h4>R&Q Colombia</h4>
          <p>
            Carrera 7 Nº 37-25 Oficina <br />
            801 Bogotá, Colombia <br />
            +571 457 27 29
          </p>
        </div>
        <div className="footer-column">
          <h4>R&Q Perú</h4>
          <p>
            Av. El Derby 055, CE <br />
            Cronos, Torre 1 Piso 7, <br />
            Santiago de Surco, Lima-Perú <br />
            +511 480 1184
          </p>
        </div>
      </div>
      
      {/* Sección de Certificaciones */}
      <div className="certifications-container">
        <div className="cert-logos">
          {/* Aquí puedes poner las imágenes de tus certificaciones */}
          <img src="https://via.placeholder.com/80x60.png?text=Cert1" alt="Certificación 1" />
          <img src="https://via.placeholder.com/80x60.png?text=Cert2" alt="Certificación 2" />
          <img src="https://via.placeholder.com/80x60.png?text=Cert3" alt="Certificación 3" />
          <img src="https://via.placeholder.com/80x60.png?text=Cert4" alt="Certificación 4" />
        </div>
        <p>Certificados en ISO 9001:2015, ISO 14001:2015, ISO 45001:2018 con LRQA</p>
      </div>
    </footer>
  );
};

export default Footer;