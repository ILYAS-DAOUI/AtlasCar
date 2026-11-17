import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, ShieldCheck, Star, Trophy, MessageCircle } from 'lucide-react';
import { MOROCCO_AGENCIES } from '../data/carsData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const col1 = MOROCCO_AGENCIES.slice(0, 3);
  const col2 = MOROCCO_AGENCIES.slice(3, 7);
  const col3 = MOROCCO_AGENCIES.slice(7, 10);

  return (
    <>
      <section className="prefooter-bg">
        <div className="container prefooter-grid">
          <div className="prefooter-card">
            <h3>À propos de votre réservation</h3>
            <div className="prefooter-links">
              <Link to="/mes-reservations">Gérer ma réservation →</Link>
              <Link to="/mes-reservations">Imprimer votre facture →</Link>
              <Link to="/login">Accès Administrateur →</Link>
            </div>
          </div>

          <div className="prefooter-card">
            <h3>Inscrivez-vous à notre newsletter</h3>
            <p style={{ fontSize: '0.84rem', color: '#6b7280' }}>
              Inscrivez-vous à notre newsletter et recevez les meilleures offres du moment en exclusivité !
            </p>
            {subscribed ? (
              <p style={{ marginTop: 12, color: '#009900', fontWeight: 700, fontSize: '0.88rem' }}>
                ✓ Merci ! Votre inscription à la newsletter est confirmée.
              </p>
            ) : (
              <form className="newsletter-form" onSubmit={handleNewsletter}>
                <input
                  type="email"
                  placeholder="Votre adresse e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn-yellow" style={{ padding: '9px 14px' }}>
                  <ArrowRight size={18} />
                </button>
              </form>
            )}
          </div>

          <div className="prefooter-card">
            <h3>Réservez sur l&apos;application en quelques clics.</h3>
            <p style={{ fontSize: '0.84rem', color: '#6b7280' }}>
              Téléchargez l&apos;application AtlasCar sur iOS et Android.
            </p>
            <div className="store-badges">
              <span className="store-badge">App Store</span>
              <span className="store-badge">Google Play</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <h2 className="section-title">Location de voiture au Maroc avec AtlasCar</h2>
          <div className="directory-grid">
            {[col1, col2, col3].map((column, idx) => (
              <div key={idx}>
                {column.map((cityGroup) => (
                  <div key={cityGroup.city} className="city-block">
                    <h4>{cityGroup.city}</h4>
                    <ul>
                      {cityGroup.agencies.map((ag) => (
                        <li key={ag.id}>
                          <Link to={`/vehicules?ville=${encodeURIComponent(cityGroup.city)}`}>
                            • {ag.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="awards-bar">
        <div className="container awards-grid">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <ShieldCheck size={22} color="#009900" />
            <span>ISO 9001 Certifié</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Star size={22} color="#009900" />
            <span>TripAdvisor Travellers&apos; Favourites</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Trophy size={22} color="#009900" />
            <span>World&apos;s Leading Car Rental Company Website</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Award size={22} color="#009900" />
            <span>WTTC Safe Travels</span>
          </div>
        </div>
      </div>

      <footer className="footer-bottom">
        <div className="container footer-bottom-inner">
          <div>© AtlasCar 2026</div>
          <div className="footer-legal">
            <Link to="/">Plan du site</Link>
            <Link to="/contact">Mentions légales</Link>
            <Link to="/contact">Politique de cookies</Link>
            <Link to="/contact">Nous contacter</Link>
          </div>
        </div>
      </footer>

      <button className="chat-fab" onClick={() => setChatOpen(!chatOpen)}>
        <MessageCircle size={18} />
        <span>We Are Here!</span>
      </button>

      {chatOpen && (
        <div
          style={{
            position: 'fixed',
            right: 22,
            bottom: 76,
            width: 300,
            background: '#ffffff',
            borderRadius: 10,
            boxShadow: '0 12px 30px rgba(0,0,0,0.2)',
            border: '1px solid #e5e7eb',
            padding: 16,
            zIndex: 50,
          }}
        >
          <div style={{ fontWeight: 700, color: '#009900', marginBottom: 6 }}>
            Assistance AtlasCar Maroc
          </div>
          <p style={{ fontSize: '0.84rem', color: '#4b5563', marginBottom: 12 }}>
            Besoin d&apos;aide pour votre réservation au Maroc ? Notre équipe est disponible 24h/24 au{' '}
            <strong>+212 5 22 44 09 09</strong>.
          </p>
          <Link
            to="/contact"
            className="btn-green"
            style={{ width: '100%' }}
            onClick={() => setChatOpen(false)}
          >
            Contacter un conseiller
          </Link>
        </div>
      )}
    </>
  );
}
