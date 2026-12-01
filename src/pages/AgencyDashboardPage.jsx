import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Car, CalendarCheck, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { fleetStats, bookingTotals } from '../utils/stats';
import StatsGrid from '../components/admin/StatsGrid';
import CarForm from '../components/admin/CarForm';
import FleetTable from '../components/admin/FleetTable';
import BookingsTable from '../components/admin/BookingsTable';

// Dashboard d'une agence partenaire : elle ne voit et ne gère que ses propres véhicules
export default function AgencyDashboardPage() {
  const { cars, agencies, bookings, addCar, currentUser } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('fleet');
  const [showAddForm, setShowAddForm] = useState(false);

  const agency =
    currentUser?.role === 'agency' ? agencies.find((a) => a.id === currentUser.agencyId) : null;

  useEffect(() => {
    document.title = 'Espace Agence | AtlasCar Maroc';
    // Pas connecté en tant qu'agence (ou agence supprimée par l'admin) : retour à la connexion
    if (!agency) {
      navigate('/login');
    }
  }, [agency, navigate]);

  if (!agency) {
    return null;
  }

  const myCars = cars.filter((c) => c.agencyId === agency.id);
  const myCarIds = new Set(myCars.map((c) => c.id));
  const myBookings = bookings.filter((b) => b.agencyId === agency.id || myCarIds.has(b.carId));
  const stats = { ...fleetStats(myCars, bookings), ...bookingTotals(myBookings) };

  const handleCreateCar = (newCar) => {
    addCar(newCar);
    setShowAddForm(false);
  };

  return (
    <div className="section-block" style={{ background: '#f8fafc' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: '#009900',
                fontWeight: 700,
                fontSize: '0.85rem',
                marginBottom: 4,
              }}
            >
              <Building2 size={17} /> Espace Agence • {agency.city} • Code {agency.code}
            </div>
            <h1 className="section-title">{agency.name}</h1>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-yellow"
            style={{ padding: '10px 18px' }}
          >
            <Plus size={18} />
            {showAddForm ? 'Fermer le formulaire' : 'Ajouter un véhicule'}
          </button>
        </div>

        <StatsGrid
          items={[
            { label: 'Modèles au catalogue', value: stats.models },
            { label: 'Véhicules en stock (unités)', value: stats.units },
            { label: 'Loués actuellement', value: stats.rented, color: '#d97706' },
            { label: 'Restants disponibles', value: stats.remaining, color: '#009900' },
            { label: 'Locations réalisées', value: stats.rentals },
            { label: "Chiffre d'affaires", value: `${stats.revenue} MAD` },
          ]}
        />

        {showAddForm && <CarForm agency={agency} onCreate={handleCreateCar} />}

        <div className="vehicle-tabs" style={{ marginBottom: 16 }}>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'fleet' ? 'active' : ''}`}
            onClick={() => setActiveTab('fleet')}
          >
            <Car size={17} /> Mes véhicules ({myCars.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            <CalendarCheck size={17} /> Réservations ({myBookings.length})
          </button>
        </div>

        {activeTab === 'fleet' ? (
          <FleetTable cars={myCars} />
        ) : (
          <BookingsTable bookings={myBookings} />
        )}
      </div>
    </div>
  );
}
