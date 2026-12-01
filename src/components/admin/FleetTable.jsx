import React from 'react';
import { CheckCircle2, XCircle, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { carStats } from '../../utils/stats';

const numberInputStyle = {
  width: 78,
  padding: '5px 8px',
  border: '1px solid #d1d5db',
  borderRadius: 5,
  fontWeight: 700,
};

function remainingClass(remaining) {
  if (remaining <= 0) return 'pill pill-red';
  if (remaining === 1) return 'pill pill-amber';
  return 'pill pill-green';
}

// Tableau de la flotte : stock, véhicules loués, restants, disponibilité, suppression
export default function FleetTable({ cars, showAgency = false }) {
  const {
    bookings,
    agencies,
    toggleCarAvailability,
    updateCarPrice,
    updateCarQuantity,
    deleteCar,
  } = useApp();

  const agencyName = (agencyId) =>
    agencyId ? agencies.find((a) => a.id === agencyId)?.name || 'Agence supprimée' : 'AtlasCar (siège)';

  const handleDelete = (car) => {
    if (window.confirm(`Supprimer « ${car.name} » du catalogue ?`)) {
      deleteCar(car.id);
    }
  };

  if (cars.length === 0) {
    return (
      <div className="admin-table-wrap" style={{ padding: 36, textAlign: 'center', color: '#6b7280' }}>
        Aucun véhicule pour le moment.
      </div>
    );
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Véhicule</th>
            {showAgency && <th>Agence</th>}
            <th>Prix / jour (MAD)</th>
            <th>Stock total</th>
            <th>Loués</th>
            <th>Restants</th>
            <th>Locations réalisées</th>
            <th>Disponibilité</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => {
            const stats = carStats(car, bookings);
            const isAvailable = car.available !== false;

            return (
              <tr key={car.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img
                      src={car.image}
                      alt={car.name}
                      style={{ width: 68, height: 46, objectFit: 'cover', borderRadius: 6 }}
                    />
                    <div>
                      <strong>{car.name}</strong>
                      <div style={{ fontSize: '0.76rem', color: '#6b7280' }}>
                        {car.categoryLabel} • {car.cities.slice(0, 3).join(', ')}
                      </div>
                    </div>
                  </div>
                </td>

                {showAgency && <td>{agencyName(car.agencyId)}</td>}

                <td>
                  <input
                    type="number"
                    min="0"
                    value={car.pricePerDay}
                    onChange={(e) => updateCarPrice(car.id, e.target.value)}
                    style={numberInputStyle}
                  />
                </td>

                <td>
                  <input
                    type="number"
                    min="0"
                    value={car.quantity}
                    onChange={(e) => updateCarQuantity(car.id, e.target.value)}
                    style={numberInputStyle}
                  />
                </td>

                <td>
                  <strong>{stats.rented}</strong>
                </td>

                <td>
                  <span className={remainingClass(stats.remaining)}>{stats.remaining}</span>
                </td>

                <td>{stats.rentals}</td>

                <td>
                  <button
                    type="button"
                    onClick={() => toggleCarAvailability(car.id)}
                    className={isAvailable ? 'pill pill-green pill-btn' : 'pill pill-red pill-btn'}
                  >
                    {isAvailable ? (
                      <>
                        <CheckCircle2 size={14} /> Disponible
                      </>
                    ) : (
                      <>
                        <XCircle size={14} /> Indisponible
                      </>
                    )}
                  </button>
                </td>

                <td>
                  <button
                    type="button"
                    onClick={() => handleDelete(car)}
                    className="btn-icon-danger"
                    title="Supprimer ce véhicule"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
