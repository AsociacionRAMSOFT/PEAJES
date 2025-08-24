import React, { useState, useEffect } from 'react';
import './AdminVideos.css';

const AdminVideos = ({ onVolver }) => {
  const [videos, setVideos] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [videoType, setVideoType] = useState('local'); // 'local' o 'youtube'
  const [file, setFile] = useState(null);
  const [youtubeId, setYoutubeId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchVideos = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/videos');
            const data = await response.json();
            setVideos(data);
        } catch (error) {
            console.error("Error fetching videos:", error);
        }
    };
    fetchVideos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const token = localStorage.getItem('token');
    
    const formData = new FormData();
    formData.append('data', JSON.stringify({ title, description, video_type: videoType, youtube_embed_id: youtubeId }));
    
    if (videoType === 'local' && file) {
      formData.append('video', file);
    } else if (videoType === 'local' && !file) {
      return setError('Por favor, selecciona un archivo de video local.');
    } else if (videoType === 'youtube' && !youtubeId) {
      return setError('Por favor, ingresa la ID del video de YouTube.');
    }

    try {
        const response = await fetch('http://localhost:5000/api/videos', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` },
            body: formData
        });
        const newVideo = await response.json();
        if (!response.ok) throw new Error(newVideo.msg || 'Error al subir/crear video');
        
        setVideos([newVideo, ...videos]);
        e.target.reset();
        setTitle('');
        setDescription('');
        setFile(null);
        setYoutubeId('');
        setVideoType('local');
    } catch (err) {
        setError(err.message);
    }
  };

  const handleDelete = async (id) => {
      if(!window.confirm('¿Seguro que quieres eliminar este video?')) return;
      const token = localStorage.getItem('token');
      try {
        await fetch(`http://localhost:5000/api/videos/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        setVideos(videos.filter(v => v.id !== id));
      } catch (error) {
        console.error("Error deleting video:", error);
      }
  };

  return (
    <div className="admin-videos-container">
      <button onClick={onVolver} className="volver-btn">&lt; Volver</button>
      <h2>Gestión de Videos</h2>
      
      <div className="admin-videos-content">
        <form onSubmit={handleSubmit} className="video-form">
          <h3>Añadir Nuevo Video</h3>
          {error && <p className="error-message">{error}</p>}
          <input type="text" placeholder="Título del video" value={title} onChange={e => setTitle(e.target.value)} required />
          <textarea placeholder="Descripción del video" value={description} onChange={e => setDescription(e.target.value)}></textarea>

          <div className="form-group">
            <label>Tipo de Video:</label>
            <select value={videoType} onChange={e => setVideoType(e.target.value)}>
              <option value="local">Subir Archivo Local</option>
              <option value="youtube">Insertar ID de YouTube</option>
            </select>
          </div>

          {videoType === 'local' && (
            <div className="form-group">
              <label>Archivo de Video:</label>
              <input type="file" accept="video/*" onChange={e => setFile(e.target.files[0])} />
            </div>
          )}

          {videoType === 'youtube' && (
            <div className="form-group">
              <label>ID de Video de YouTube:</label>
              <input type="text" placeholder="Ej: dQw4w9WgXcQ" value={youtubeId} onChange={e => setYoutubeId(e.target.value)} />
            </div>
          )}

          <button type="submit">Guardar Video</button>
        </form>

        <div className="videos-list">
          <h3>Videos Actuales</h3>
          {videos.map(video => (
            <div key={video.id} className="video-item">
              <span>{video.title} ({video.video_type === 'youtube' ? 'YouTube' : 'Local'})</span>
              <button onClick={() => handleDelete(video.id)} className="delete-btn">Eliminar</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminVideos;