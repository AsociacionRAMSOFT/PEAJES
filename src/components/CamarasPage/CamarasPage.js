import React from 'react';
import './CamarasPage.css';

// Datos de ejemplo para las cámaras.
// En una aplicación real, las URLs vendrían de una API o un servicio de streaming.
const camarasData = [
  {
    id: 'CAM-01',
    nombre: 'Acceso Norte - Carril 1',
    // Usamos una imagen estática como placeholder.
    url: 'https://via.placeholder.com/600x400.png?text=Cámara+Carril+1',
  },
  {
    id: 'CAM-02',
    nombre: 'Acceso Norte - Carril 2',
    url: 'https://via.placeholder.com/600x400.png?text=Cámara+Carril+2',
  },
  {
    id: 'CAM-03',
    nombre: 'Salida Sur - Panorámica',
    url: 'https://via.placeholder.com/600x400.png?text=Cámara+Panorámica',
  },
  {
    id: 'CAM-04',
    nombre: 'Patio de Administración',
    url: 'https://via.placeholder.com/600x400.png?text=Cámara+Administración',
  },
];

const CamarasPage = () => {
  return (
    <div className="camaras-container">
      <h1 className="camaras-title">Visor de Cámaras en Vivo</h1>
      <div className="camaras-grid">
        {camarasData.map((camara) => (
          <div key={camara.id} className="camara-feed">
            <img src={camara.url} alt={`Vista de ${camara.nombre}`} className="camara-video" />
            <div className="camara-caption">
              <span className="live-indicator"></span>
              <h4>{camara.nombre}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CamarasPage;