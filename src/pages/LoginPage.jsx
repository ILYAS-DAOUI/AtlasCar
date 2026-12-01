import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ShieldCheck, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const DEMO_ACCESS = [
  { label: 'Admin', id: 'admin@AtlasCar.ma', password: 'admin123' },
  { label: 'Agence Casablanca', id: 'AG-CASA', password: 'agence123' },
  { label: 'Agence Marrakech', id: 'marrakech@atlascar.ma', password: 'agence123' },
];

export default function LoginPage() {
  const { login, currentUser } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@AtlasCar.ma');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Connexion | AtlasCar Maroc';
    if (currentUser?.role === 'admin') {
      navigate('/admin');
    } else if (currentUser?.role === 'agency') {
      navigate('/agence');
    }
  }, [currentUser, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = login(email.trim(), password);
    if (result.success) {
      if (result.role === 'admin') {
        navigate('/admin');
      } else if (result.role === 'agency') {
        navigate('/agence');
      } else {
        navigate('/mes-reservations');
      }
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="section-block" style={{ background: '#f8fafc' }}>
      <div className="container" style={{ maxWidth: 460 }}>
        <div
          style={{
            background: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: 12,
            padding: 32,
            boxShadow: '0 10px 25px rgba(0,0,0,0.06)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 22 }}>
            <div
              style={{
                width: 50,
                height: 50,
                borderRadius: '50%',
                background: '#ecfdf5',
                color: '#009900',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
              }}
            >
              <ShieldCheck size={28} />
            </div>
            <h1 style={{ fontSize: '1.45rem', fontWeight: 800 }}>Connexion à votre espace</h1>
            <p style={{ fontSize: '0.88rem', color: '#6b7280', marginTop: 4 }}>
              Administrateur, agence partenaire ou client
            </p>
          </div>

          <div
            style={{
              background: '#f0fdf4',
              border: '1px solid #bbf7d0',
              borderRadius: 8,
              padding: 12,
              fontSize: '0.82rem',
              color: '#166534',
              marginBottom: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <strong>Accès démo :</strong>
            {DEMO_ACCESS.map((d) => (
              <div
                key={d.label}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}
              >
                <span>
                  {d.label} : <code>{d.id}</code> / <code>{d.password}</code>
                </span>
                <button
                  type="button"
                  className="btn-small"
                  onClick={() => {
                    setEmail(d.id);
                    setPassword(d.password);
                  }}
                >
                  Utiliser
                </button>
              </div>
            ))}
          </div>

          {error && (
            <div
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#b91c1c',
                padding: 10,
                borderRadius: 6,
                fontSize: '0.84rem',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 14,
              }}
            >
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="field-group">
              <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                E-mail ou code agence
              </label>
              <div className="input-box">
                <Mail size={17} color="#6b7280" />
                <input
                  type="text"
                  placeholder="votre@email.ma ou AG-XXX"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="field-group">
              <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Mot de passe</label>
              <div className="input-box">
                <Lock size={17} color="#6b7280" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-yellow" style={{ width: '100%', marginTop: 6 }}>
              Se connecter
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
