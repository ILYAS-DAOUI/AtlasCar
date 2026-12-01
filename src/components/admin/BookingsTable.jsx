import React from 'react';
import { CheckCircle2, XCircle, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  STATUS_ACTIVE,
  STATUS_DONE,
  STATUS_CANCELLED,
  getStatus,
  bookingAgencyId,
} from '../../utils/stats';

function statusClass(status) {
  if (status === STATUS_ACTIVE) return 'pill pill-amber';
  if (status === STATUS_DONE) return 'pill pill-green';
  return 'pill pill-gray';
}

// Tableau des réservations avec gestion du statut (louée → restituée / annulée)
export default function BookingsTable({ bookings, showAgency = false, allowDelete = false }) {
  const { cars, agencies, updateBookingStatus, cancelBooking } = useApp();

  const agencyName = (booking) => {
    const agencyId = bookingAgencyId(booking, cars);
    if (!agencyId) return 'AtlasCar (siège)';
    return agencies.find((a) => a.id === agencyId)?.name || 'Agence supprimée';
  };

  const handleDelete = (booking) => {
    if (window.confirm(`Supprimer définitivement la réservation ${booking.reference} ?`)) {
      cancelBooking(booking.reference);
    }
  };

  if (bookings.length === 0) {
    return (
      <div className="admin-table-wrap" style={{ padding: 36, textAlign: 'center', color: '#6b7280' }}>
        Aucune réservation client enregistrée pour le moment.
      </div>
    );
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Réf.</th>
            <th>Client</th>
            <th>Véhicule</th>
            {showAgency && <th>Agence</th>}
            <th>Ville & durée</th>
            <th>Total</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => {
            const status = getStatus(b);
            return (
              <tr key={b.reference}>
                <td>
                  <strong>{b.reference}</strong>
                  <div style={{ fontSize: '0.74rem', color: '#6b7280' }}>{b.createdAt}</div>
                </td>
                <td>
                  <div>{b.fullName}</div>
                  <div style={{ fontSize: '0.78rem', color: '#6b7280' }}>{b.phone}</div>
                </td>
                <td>{b.carName}</td>
                {showAgency && <td>{agencyName(b)}</td>}
                <td>
                  {b.city} ({b.days} j)
                </td>
                <td>
                  <strong style={{ color: '#009900' }}>{b.totalPrice} MAD</strong>
                </td>
                <td>
                  <span className={statusClass(status)}>{status}</span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {status === STATUS_ACTIVE && (
                      <>
                        <button
                          type="button"
                          className="btn-small btn-small-green"
                          onClick={() => updateBookingStatus(b.reference, STATUS_DONE)}
                          title="Le client a rendu le véhicule : une unité est libérée"
                        >
                          <CheckCircle2 size={14} /> Restituée
                        </button>
                        <button
                          type="button"
                          className="btn-small btn-small-red"
                          onClick={() => updateBookingStatus(b.reference, STATUS_CANCELLED)}
                          title="Annuler la réservation : une unité est libérée"
                        >
                          <XCircle size={14} /> Annuler
                        </button>
                      </>
                    )}
                    {allowDelete && (
                      <button
                        type="button"
                        className="btn-icon-danger"
                        onClick={() => handleDelete(b)}
                        title="Supprimer définitivement"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
