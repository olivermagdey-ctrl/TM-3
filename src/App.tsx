import { Outlet, Link } from 'react-router-dom';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <header className="glass-panel" style={{ padding: '1.5rem', margin: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ marginBottom: 0, fontSize: '1.5rem', color: 'var(--color-text)' }}>Room Management System</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>AASTMT</p>
        </div>
        <div>
          <Link to="/" className="btn btn-secondary" style={{ marginRight: '1rem' }}>Employee Dashboard</Link>
          <Link to="/admin" className="btn btn-primary">Admin Login</Link>
        </div>
      </header>

      <Outlet />
    </div>
  );
}

export default App;
