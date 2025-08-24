import React, { useState, useEffect } from 'react';
import './InterventoriaPage.css';

const InterventoriaPage = ({ reporteParaEditar, onVolver }) => {
  // Estados para los campos de texto
  const [titulo, setTitulo] = useState('');
  const [resumen, setResumen] = useState('');
  
  // Estado para el archivo de imagen seleccionado
  const [imagen, setImagen] = useState(null);
  
  // Estado para los mensajes
  const [error, setError] = useState('');

  // Efecto para llenar el formulario si estamos en modo "edición"
  useEffect(() => {
    if (reporteParaEditar) {
      // Llenamos el formulario con los datos del reporte a editar
      setTitulo(reporteParaEditar.data.titulo);
      setResumen(reporteParaEditar.data.resumen);
      // La edición de la imagen se puede manejar como una acción separada
      setImagen(null); // Reseteamos la imagen al editar
    } else {
      // Limpiamos el formulario para crear un nuevo reporte
      setTitulo('');
      setResumen('');
      setImagen(null);
    }
  }, [reporteParaEditar]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // --- Lógica para CREAR un nuevo reporte ---
    if (!reporteParaEditar) {
      if (!titulo || !imagen) {
        setError('Por favor, completa el título y selecciona una imagen.');
        return;
      }

      // 1. Usamos FormData para poder enviar texto e imagen juntos
      const formData = new FormData();

      // 2. Agregamos el archivo de la imagen
      formData.append('imagen', imagen);

      // 3. Agregamos los datos de texto como un string JSON
      const reporteData = { titulo, resumen };
      formData.append('data', JSON.stringify(reporteData));

      // 4. Obtenemos el token de autenticación que guardamos al iniciar sesión
      const token = localStorage.getItem('token');
      if (!token) {
          setError('No estás autenticado. Por favor, inicia sesión.');
          return;
      }

      try {
        // 5. Hacemos la petición POST al backend
        const response = await fetch('http://localhost:5000/api/reportes', {
          method: 'POST',
          headers: {
            // No establecemos 'Content-Type', el navegador lo hace automáticamente con FormData
            'Authorization': `Bearer ${token}`
          },
          body: formData,
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.msg || 'Error al crear la publicación.');
        }

        alert('¡Publicación creada con éxito!');
        onVolver(); // Volvemos a la lista de reportes

      } catch (err) {
        setError(err.message);
      }
    }
    // Aquí iría la lógica para ACTUALIZAR (PUT) si 'reporteParaEditar' existe
  };

  return (
    <div className="interventoria-container modo-edicion">
      <button onClick={onVolver} className="volver-btn">&lt; Volver a la lista</button>
      <form onSubmit={handleSubmit} className="editor-section">
        <h2>{reporteParaEditar ? 'Editando Reporte' : 'Crear Nuevo Reporte'}</h2>
        {error && <p className="error-message">{error}</p>}
        
        <label>Título del Reporte</label>
        <input type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} required />

        <label>Resumen</label>
        <textarea rows="5" value={resumen} onChange={(e) => setResumen(e.target.value)}></textarea>
        
        <label>Subir Evidencia Fotográfica</label>
        <input type="file" onChange={(e) => setImagen(e.target.files[0])} accept="image/*" required={!reporteParaEditar} />

        <button type="submit" className="submit-reporte">
            {reporteParaEditar ? 'Actualizar Reporte' : 'Guardar Nuevo Reporte'}
        </button>
      </form>
    </div>
  );
};

export default InterventoriaPage;