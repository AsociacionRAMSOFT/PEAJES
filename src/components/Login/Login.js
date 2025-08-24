import React, { useState } from 'react';
import './Login.css';

const Login = ({ switchToRegister, onLoginSuccess }) => {
  // ... (los estados se quedan igual)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/usuarios/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.msg || 'Error al iniciar sesión');
      }

      if (data.token) {
        // --- CAMBIO CLAVE AQUÍ ---
        // Ahora pasamos el token completo a la función de App.js
        onLoginSuccess(data.token);
      }

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    // ... (el JSX del formulario se queda igual)
    <div className="login-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleLoginSubmit}>
        {error && <p className="error-message">{error}</p>}
        
        <div className="form-group">
          <label htmlFor="email">Correo Electrónico</label>
          <input 
            type="email" 
            id="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <input 
            type="password" 
            id="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
        </div>
        <button type="submit" className="submit-btn">Ingresar</button>
      </form>
      <p>
        ¿No tienes una cuenta? <button type="button" onClick={switchToRegister} className="switch-btn">Regístrate</button>
      </p>
    </div>
  );
};

export default Login;