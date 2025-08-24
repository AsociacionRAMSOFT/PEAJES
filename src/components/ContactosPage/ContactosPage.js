import React, { useState } from 'react';
import './ContactosPage.css';

const ContactosPage = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [anexo, setAnexo] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // --- LÓGICA ACTUALIZADA ---
    let alertMessage = `Formulario enviado por: ${nombre}`;
    if (anexo) {
      alertMessage += `\nArchivo adjunto: ${anexo.name}`;
    }
    alert(alertMessage);
    // -------------------------

    // Limpiar formulario
    setNombre('');
    setEmail('');
    setMensaje('');
    setAnexo(null);
    // Para limpiar el input de tipo file, necesitamos una pequeña "trampa"
    e.target.reset(); 
  };

  return (
    <div className="contactos-wrapper">
      <div className="contactos-container">
        {/* --- Columna del Formulario --- */}
        <div className="form-columna">
          <h2>Formulario Contacto / PQR</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nombre">Nombre *</label>
              <input 
                type="text" 
                id="nombre" 
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input 
                type="email" 
                id="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="mensaje">Mensaje *</label>
              <textarea 
                id="mensaje" 
                rows="6"
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                required
              ></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="anexo">Anexo</label>
              <input 
                type="file" 
                id="anexo"
                onChange={(e) => setAnexo(e.target.files[0])}
              />
            </div>
            <button type="submit" className="submit-btn">Enviar Mensaje</button>
          </form>
        </div>

        {/* --- Columna de Información --- */}
        <div className="info-columna">
          <div className="info-section">
            <h2>Correos</h2>
            <ul>
              <li>
                <strong>Coordinación</strong>
                <a href="mailto:correspondencia@incoplan-saitec.com">correspondencia@incoplan-saitec.com</a>
              </li>
              <li>
                <strong>Administrativo</strong>
                <a href="mailto:administracion@incoplan-saitec.com">administracion@incoplan-saitec.com</a>
              </li>
              <li>
                <strong>Facturas Electrónicas</strong>
                <a href="mailto:facturacion@incoplan-saitec.com">facturacion@incoplan-saitec.com</a>
              </li>
            </ul>
          </div>
          <div className="info-section">
            <h2>Teléfono Administración</h2>
            <ul>
              <li>
                <strong>601-3215958</strong>
                <span>Bogotá</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactosPage;