import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import AppointmentProvider from './context/AppointmentProvider'
import AuthProvider from './context/AuthProvider' // <-- NUEVO
import AgendarPage from './components/AgendarPage'
import ConsultasPage from './components/ConsultasPage'
import LoginModal from './components/LoginModal' // <-- NUEVO
import { AuthContext } from './context/AuthContext' // <-- NUEVO
import { useContext } from 'react' // <-- NUEVO

function AppContent() {
  const { isAuthenticated, logout } = useContext(AuthContext)

  return (
    <BrowserRouter>
      <header className="page-frame top-frame">
        <div className="color-band green-band"></div>
        <div className="color-band main-band">
          <h1 className="header-title">
            <span className="psi-symbol">&#936;</span> Consultorio Psicológico
          </h1>
          <nav>
            <NavLink to="/" className={({ isActive }) => isActive ? 'activo' : ''} end>
              Agendar
            </NavLink>
            <NavLink to="/consultas" className={({ isActive }) => isActive ? 'activo' : ''}>
              Revisión
            </NavLink>
            {/* Botón para salir, solo visible si está logueada */}
            {isAuthenticated && (
              <button onClick={logout} style={{ marginLeft: '15px', background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}>
                Cerrar Sesión
              </button>
            )}
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<AgendarPage />} />
        
        {/* RUTA PROTEGIDA */}
        <Route 
          path="/consultas" 
          element={isAuthenticated ? <ConsultasPage /> : <LoginModal />} 
        />
      </Routes>

      <footer className="page-frame bottom-frame">
         {/* ... Tu footer ... */}
      </footer>
    </BrowserRouter>
  )
}

function App() {
  return (
    <AppointmentProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </AppointmentProvider>
  )
}

export default App

/*import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import AppointmentProvider from './context/AppointmentProvider'
import AgendarPage from './components/AgendarPage'
import ConsultasPage from './components/ConsultasPage'


function App() {
  return (
    <AppointmentProvider>
      <BrowserRouter>
        <header className="page-frame top-frame">
          <div className="color-band green-band"></div>
          <div className="color-band main-band">
            <h1 className="header-title">
              <span className="psi-symbol">&#936;</span> Consultorio Psicológico
            </h1>
            <nav>
              <NavLink
                to="/agendar"
                className={({ isActive }) => isActive ? 'activo' : ''}
              >
                Agendar
              </NavLink>
              <NavLink
                to="/consultas"
                className={({ isActive }) => isActive ? 'activo' : ''}
              >
                Revisión
              </NavLink>
            </nav>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Navigate to="/agendar" replace />} />
          <Route path="/agendar" element={<AgendarPage />} />
          <Route path="/consultas" element={<ConsultasPage />} />
        </Routes>

        <footer className="page-frame bottom-frame">
          <div className="color-band green-band"></div>
          <div className="color-band main-band footer-content">
            <p>
              <i className="phone-alt"></i> Teléfono: 55 1234 5678 |
              <i className="envelope"></i> Email: info@consultorio.com |
              <i className="facebook"></i> Facebook: @PsicologiaSalud
            </p>
          </div>
        </footer>
      </BrowserRouter>
    </AppointmentProvider>
  )
}

export default App
*/