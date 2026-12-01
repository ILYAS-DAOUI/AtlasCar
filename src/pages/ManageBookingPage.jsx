import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Search, CalendarCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getStatus, STATUS_ACTIVE, STATUS_DONE } from '../utils/stats';

export default function ManageBookingPage() {
  const { bookings, cancelBooking } = useApp();
  const [searchCode, setSearchCode] = useState('');

  useEffect(() => {
    document.title = 'Gérer mes réservations | AtlasCar Maroc';
  }, []);

  const visibleBookings = searchCode.trim()
    ? bookings.filter((b) =>
        b.reference.toLowerCase().includes(searchCode.trim().toLowerCase())
      )
    : bookings;

  return (
    <div className="section-block">
      <div className="container" style={{ maxWidth: 880 }}>
        <h1 className="section-title">Gérez votre réservation</h1>
        <p className="section-subtitle">
          Consultez, imprimez ou annulez vos réservations AtlasCar Maroc en ligne.
        </p>

        <div className="input-box" style={{ maxWidth: 420, marginBottom: 24 }}>
          <Search size={18} color="#6b7280" />
          <input
            type="text"
            placeholder="Rechercher par numéro de dossier (ex: EUR-123456)"
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
          />
        </div>

        {visibleBookings.length === 0 ? (
          <div
            style={{
              background: '#f9fafb',
              border: '1px solid #e5e7eb',
              borderRadius: 10,
              padding: 36,
              textAlign: 'center',
            }}
          >
            <CalendarCheck size={42} color="#009900" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ fontWeight: 700, marginBottom: 8 }}>Aucune réservation trouvée</h3>
            <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: 18 }}>
              Vous n&apos;avez pas encore de réservation enregistrée sur cet appareil.
            </p>
            <Link to="/vehicules" className="btn-yellow">
              Réserver un véhicule
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {visibleBookings.map((booking) => (
              <div
                key={booking.reference}
                style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: 10,
                  padding: 20,
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 16,
                  background: '#ffffff',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <img
                    src={booking.carImage}
                    alt={booking.carName}
                    style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 6 }}
                  />
                  <div>
                    <span className="badge-cat">{booking.reference}</span>
                    <span
                      style={{
                        marginLeft: 8,
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: getStatus(booking) === STATUS_DONE ? '#065f46' : getStatus(booking) === STATUS_ACTIVE ? '#92400e' : '#4b5563',
                        background: getStatus(booking) === STATUS_DONE ? '#d1fae5' : getStatus(booking) === STATUS_ACTIVE ? '#fef3c7' : '#e5e7eb',
                        padding: '2px 8px',
                        borderRadius: 999,
                      }}
                    >
                      {getStatus(booking)}
                    </span>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{booking.carName}</h3>
                    <p style={{ fontSize: '0.86rem', color: '#4b5563' }}>
                      Agence : <strong>{booking.city}</strong> • Durée :{' '}
                      <strong>{booking.days} jour(s)</strong>
                    </p>
                    <p style={{ fontSize: '0.82rem', color: '#6b7280' }}>
                      Conducteur : {booking.fullName} ({booking.phone})
                    </p>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div className="price-tag" style={{ marginBottom: 8 }}>
                    {booking.totalPrice} MAD
                  </div>
                  {getStatus(booking) === STATUS_ACTIVE && (
                  <button
                    type="button"
                    onClick={() => cancelBooking(booking.reference)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      background: '#fee2e2',
                      color: '#b91c1c',
                      border: 'none',
                      borderRadius: 6,
                      padding: '8px 12px',
                      fontWeight: 600,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                    }}
                  >
                    <Trash2 size={15} /> Annuler
                  </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
