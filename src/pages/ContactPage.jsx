import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { MOROCCO_AGENCIES } from '../data/carsData';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Demande de réservation');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    document.title = 'Agences & Contact | AtlasCar Maroc';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="section-block">
      <div className="container">
        <h1 className="section-title">Nos agences au Maroc & Service Client</h1>
        <p className="section-subtitle">
          Retrouvez-nous dans les aéroports et centres-villes des 10 principales villes du Maroc.
        </p>

        <div className="explore-grid" style={{ alignItems: 'start', marginBottom: 42 }}>
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: 10,
              padding: 24,
            }}
          >
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 14 }}>
              Envoyez-nous un message
            </h2>

            {sent ? (
              <div style={{ padding: 20, background: '#ecfdf5', borderRadius: 8, color: '#065f46' }}>
                <CheckCircle2 size={28} color="#009900" style={{ marginBottom: 8 }} />
                <p style={{ fontWeight: 700 }}>Message envoyé avec succès !</p>
                <p style={{ fontSize: '0.88rem', marginTop: 4 }}>
                  Notre service client AtlasCar Maroc vous répondra dans les plus brefs délais.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <input
                  type="text"
                  placeholder="Votre nom complet"
                  className="input-box"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  type="email"
                  placeholder="Votre e-mail"
                  className="input-box"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <select
                  className="input-box"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                >
                  <option value="Demande de réservation">Demande de réservation</option>
                  <option value="Modification / Facture">Modification / Facture</option>
                  <option value="Location Longue Durée">Location Longue Durée</option>
                  <option value="Autre demande">Autre demande</option>
                </select>
                <textarea
                  rows="4"
                  placeholder="Votre message..."
                  className="input-box"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
                <button type="submit" className="btn-green">
                  Envoyer le message
                </button>
              </form>
            )}
          </div>

          <div
            style={{
              background: '#f9fafb',
              border: '1px solid #e5e7eb',
              borderRadius: 10,
              padding: 24,
            }}
          >
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 14 }}>
              Siège Social AtlasCar Maroc
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.92rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <MapPin size={18} color="#009900" />
                <span>144 Avenue des Forces Armées Royales, Casablanca 20000</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Phone size={18} color="#009900" />
                <span>+212 5 22 44 09 09 (Assistance 24h/24)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Mail size={18} color="#009900" />
                <span>reservation@AtlasCar.ma</span>
              </div>
            </div>
          </div>
        </div>

        <h2 className="section-title" style={{ marginBottom: 16 }}>
          Liste de nos agences par ville
        </h2>
        <div className="cars-grid">
          {MOROCCO_AGENCIES.map((group) => (
            <div
              key={group.city}
              style={{
                border: '1px solid #e5e7eb',
                borderRadius: 8,
                padding: 18,
                background: '#ffffff',
              }}
            >
              <h3 style={{ fontWeight: 700, color: '#009900', marginBottom: 8 }}>{group.city}</h3>
              {group.agencies.map((ag) => (
                <div key={ag.id} style={{ marginBottom: 8, fontSize: '0.88rem' }}>
                  <strong>{ag.name}</strong>
                  <div style={{ color: '#6b7280' }}>{ag.address}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
