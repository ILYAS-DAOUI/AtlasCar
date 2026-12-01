import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Globe, Car, CalendarCheck, Tag, Phone, LogIn, ShieldCheck, LogOut, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo">
          AtlasCar
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end>
            Accueil
          </NavLink>
          <NavLink to="/vehicules">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Car size={16} /> Véhicules
            </span>
          </NavLink>
          <NavLink to="/bons-plans">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Tag size={16} /> Bons plans
            </span>
          </NavLink>
          <NavLink to="/mes-reservations">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <CalendarCheck size={16} /> Mes réservations
            </span>
          </NavLink>
          <NavLink to="/contact">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Phone size={16} /> Agences & Contact
            </span>
          </NavLink>
          {currentUser?.role === 'admin' && (
            <NavLink
              to="/admin"
              style={{
                color: '#009900',
                background: '#ecfdf5',
                padding: '4px 10px',
                borderRadius: 6,
                border: '1px solid #a7f3d0',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <ShieldCheck size={16} /> Espace Admin
              </span>
            </NavLink>
          )}
          {currentUser?.role === 'agency' && (
            <NavLink
              to="/agence"
              style={{
                color: '#009900',
                background: '#ecfdf5',
                padding: '4px 10px',
                borderRadius: 6,
                border: '1px solid #a7f3d0',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Building2 size={16} /> Espace Agence
              </span>
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">
          {currentUser ? (
            <>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#374151' }}>
                {currentUser.role === 'admin'
                  ? '👑 Admin'
                  : currentUser.role === 'agency'
                  ? `🏢 ${currentUser.name}`
                  : `👤 ${currentUser.name}`}
              </span>
              {currentUser.role === 'admin' && (
                <Link to="/admin" className="btn-green" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                  Dashboard
                </Link>
              )}
              {currentUser.role === 'agency' && (
                <Link to="/agence" className="btn-green" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                  Dashboard
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="btn-login-nav"
                style={{ background: '#dc2626' }}
                title="Se déconnecter"
              >
                <LogOut size={15} /> Quitter
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-login-nav">
              <LogIn size={15} />
              <span>Connexion / Admin</span>
            </Link>
          )}

          <div className="lang-badge">
            <Globe size={15} color="#009900" />
            <span>FR</span>
          </div>
        </div>
      </div>
    </header>
  );
}
