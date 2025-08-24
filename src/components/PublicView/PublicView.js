import React, { useState, useEffect } from 'react';
import './PublicView.css';

// 1. Recibimos la nueva prop 'onCreateNew'
const PublicView = ({ isAdmin, onEdit, onDelete, onCreateNew }) => {
  // ... (toda tu lógica de useState y useEffect para fetch y delete se queda igual)
  const [reportes, setReportes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReportes = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/reportes');
        if (!response.ok) {
          throw new Error('No se pudo conectar con el servidor.');
        }
        const data = await response.json();
        setReportes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchReportes();
  }, []);

  if (isLoading) return <p>Cargando reportes...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="public-view-container">
      <div className="public-view-header">
        <h2>Nuestros Proyectos y Supervisión</h2>
        {/* 2. AÑADIMOS EL BOTÓN DE CREAR NUEVO AQUÍ */}
        {isAdmin && (
          <button onClick={onCreateNew} className="create-new-button">
            + Crear Nueva Publicación
          </button>
        )}
      </div>
      <div className="reportes-grid">
        {reportes.map(reporte => (
          <div key={reporte.id} className="reporte-card">
            <img src={`http://localhost:5000/${reporte.image_url}`} alt={reporte.data.titulo} className="card-image" />
            <div className="card-content">
              <h3>{reporte.data.titulo}</h3>
              <p>{reporte.data.resumen}</p>
              <div className="card-footer">
                <button className="card-button">Ver más &gt;</button>
                {isAdmin && (
                  <div className="admin-actions">
                    <button onClick={() => onEdit(reporte)} className="edit-button">Editar</button>
                    {/* El onDelete que tenías ya no es necesario aquí, lo maneja App.js */}
                    <button onClick={() => onDelete(reporte.id)} className="delete-button">Eliminar</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PublicView;