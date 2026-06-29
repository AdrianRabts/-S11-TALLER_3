import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDashboard } from '../services/auth.service';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(sessionStorage.getItem('user') || '{}');
  const token = sessionStorage.getItem('token');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getDashboard(token);
        setDashboardData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="dashboard-wrapper">
      <nav className="navbar">
        <div className="navbar-brand">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span>SecureApp</span>
        </div>
        <div className="navbar-user">
          <span>Hola, {user.nombre}</span>
          <button onClick={handleLogout} className="btn-logout">
            Cerrar Sesión
          </button>
        </div>
      </nav>

      <main className="dashboard-content">
        <h2>Panel de Control</h2>

        {loading && <div className="loading-text">Cargando datos del servidor...</div>}

        {error && (
          <div className="error-message">
            Error al obtener datos: {error}
          </div>
        )}

        {dashboardData && (
          <>
            <div className="token-info">
              <span className="token-badge">Token JWT Válido</span>
              <p>Endpoint protegido respondió correctamente</p>
            </div>

            <div className="cards-grid">
              <div className="stat-card blue">
                <h3>Total Ventas</h3>
                <p className="stat-number">${dashboardData.data.totalVentas.toLocaleString()}</p>
              </div>
              <div className="stat-card green">
                <h3>Clientes</h3>
                <p className="stat-number">{dashboardData.data.totalClientes}</p>
              </div>
              <div className="stat-card purple">
                <h3>Productos</h3>
                <p className="stat-number">{dashboardData.data.totalProductos}</p>
              </div>
              <div className="stat-card orange">
                <h3>Ventas Hoy</h3>
                <p className="stat-number">${dashboardData.data.ventasHoy.toLocaleString()}</p>
              </div>
            </div>

            <div className="token-display">
              <h3>Token almacenado en SessionStorage</h3>
              <code>{token}</code>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
