import React, { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import Navbar from './components/Navbar/Navbar';
import Modal from './components/Modal/Modal';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import PublicView from './components/PublicView/PublicView';
import InterventoriaPage from './components/InterventoriaPage/InterventoriaPage';
import CamarasPage from './components/CamarasPage/CamarasPage';
import ContactosPage from './components/ContactosPage/ContactosPage';
import VideosPage from './components/VideosPage/VideosPage';
import AdminVideos from './components/AdminVideos/AdminVideos';
import ArchivoPage from './components/ArchivoPage/ArchivoPage';
import AdminArchivos from './components/AdminArchivos/AdminArchivos';
import CompliancePanel from './components/CompliancePanel/CompliancePanel';
import AdminUsers from './components/AdminUsers/AdminUsers';
import Footer from './components/Footer/Footer'; // <-- 1. IMPORTA EL FOOTER

import './App.css';

function App() {
  // --- ESTADOS PRINCIPALES ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [activeView, setActiveView] = useState('inicio');
  const [reporteSeleccionado, setReporteSeleccionado] = useState(null);

  // --- EFECTO PARA VERIFICAR SESIÓN AL CARGAR LA PÁGINA ---
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 > Date.now()) {
          setIsLoggedIn(true);
          setUserRole(decoded.user.rol);
        } else {
          localStorage.removeItem('token');
        }
      } catch (error) {
        console.error("Token inválido:", error);
        localStorage.removeItem('token');
      }
    }
  }, []);


  // --- NAVEGACIÓN ---
  const navigateTo = (view) => {
    setActiveView(view);
  };

  // --- Funciones para el Admin de Publicaciones ---
  const handleCreateNew = () => {
    setReporteSeleccionado(null);
    setActiveView('formulario');
  };

  const handleEdit = (reporte) => {
    setReporteSeleccionado(reporte);
    setActiveView('formulario');
  };

  const handleDelete = async (reporteId) => {
    const token = localStorage.getItem('token');
    if (window.confirm('¿Estás seguro de que quieres eliminar este reporte?')) {
        try {
            const response = await fetch(`http://localhost:5000/api/reportes/${reporteId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!response.ok) throw new Error('Error al eliminar');
            window.location.reload();
        } catch (error) {
            alert(error.message);
        }
    }
  };

  // --- Lógica del Modal y Login ---
  const [showModal, setShowModal] = useState(false);
  const [isLoginView, setIsLoginView] = useState(true);
  const handleLoginClick = () => setShowModal(true);
  const closeModal = () => setShowModal(false);
  const switchToRegister = () => setIsLoginView(false);
  const switchToLogin = () => setIsLoginView(true);

  const handleSuccessfulLogin = (token) => {
    localStorage.setItem('token', token);
    const decoded = jwtDecode(token);
    setIsLoggedIn(true);
    setUserRole(decoded.user.rol);
    closeModal();
  };
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUserRole(null);
    navigateTo('inicio');
  };

  // --- FUNCIÓN PARA RENDERIZAR LA VISTA ACTIVA ---
  const renderActiveView = () => {
    switch (activeView) {
      case 'inicio':
        return <PublicView 
                  isAdmin={userRole === 'admin'}
                  onEdit={handleEdit} 
                  onDelete={handleDelete} 
                  onCreateNew={handleCreateNew}
                />;
      case 'camaras':
        return <CamarasPage />;
      case 'videos':
        return <VideosPage />;
      case 'archivo':
        return <ArchivoPage />;
      case 'contactos':
        return <ContactosPage />;
      case 'formulario':
        return <InterventoriaPage reporteParaEditar={reporteSeleccionado} onVolver={() => navigateTo('inicio')} />;
      case 'admin_videos':
        return <AdminVideos onVolver={() => navigateTo('inicio')} />;
      case 'admin_archivos':
        return <AdminArchivos onVolver={() => navigateTo('inicio')} />;
      case 'compliance_panel':
        return <CompliancePanel onVolver={() => navigateTo('inicio')} />;
      case 'admin_users':
        return <AdminUsers onVolver={() => navigateTo('inicio')} />;
      default:
        return <PublicView 
                  isAdmin={userRole === 'admin'}
                  onEdit={handleEdit} 
                  onDelete={handleDelete} 
                  onCreateNew={handleCreateNew}
                />;
    }
  };

  return (
    <div className="App">
      <Navbar 
        isLoggedIn={isLoggedIn} 
        handleLogout={handleLogout} 
        handleLoginClick={handleLoginClick}
        navigateTo={navigateTo}
        activeView={activeView}
      />
      
      {isLoggedIn && userRole === 'admin' && (
        <div className="admin-bar">
          <button onClick={() => navigateTo('inicio')} className="admin-nav-btn">
            Panel Publicaciones
          </button>
          <button onClick={() => navigateTo('admin_videos')} className="admin-nav-btn">
            Panel Videos
          </button>
          <button onClick={() => navigateTo('admin_archivos')} className="admin-nav-btn">
            Panel Archivos
          </button>
          <button onClick={() => navigateTo('compliance_panel')} className="admin-nav-btn">
            Panel Cumplimiento
          </button>
          <button onClick={() => navigateTo('admin_users')} className="admin-nav-btn">
            Panel Usuarios
          </button>
        </div>
      )}
      
      <main className="content">
        {renderActiveView()}
      </main>

      <Modal show={showModal} onClose={closeModal}>
        {isLoginView ? (
          <Login switchToRegister={switchToRegister} onLoginSuccess={handleSuccessfulLogin} />
        ) : (
          <Register switchToLogin={switchToLogin} />
        )}
      </Modal>

      {/* --- 2. AÑADE EL FOOTER AL FINAL DE LA APLICACIÓN --- */}
      <Footer />
    </div>
  );
}

export default App;