import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Car, CalendarCheck, RotateCcw, ShieldCheck, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { fleetStats, bookingTotals, bookingAgencyId } from '../utils/stats';
import StatsGrid from '../components/admin/StatsGrid';
import CarForm from '../components/admin/CarForm';
import FleetTable from '../components/admin/FleetTable';
import BookingsTable from '../components/admin/BookingsTable';
import AgenciesPanel from '../components/admin/AgenciesPanel';

export default function AdminDashboardPage() {
  const { cars, agencies, bookings, addCar, resetDefaultFleet, currentUser } = useApp();

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('fleet');
  const [showAddForm, setShowAddForm] = useState(false);
  // 'all' = toutes les agences, 'hq' = siège AtlasCar, sinon id d'une agence
  const [agencyFilter, setAgencyFilter] = useState('all');

  useEffect(() => {
    document.title = 'Dashboard Admin | AtlasCar Maroc';
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  if (!currentUser || currentUser.role !== 'admin') {
    return null;
  }

  const global = { ...fleetStats(cars, bookings), ...bookingTotals(bookings) };

  const matchesFilter = (agencyId) => {
    if (agencyFilter === 'all') return true;
    if (agencyFilter === 'hq') return !agencyId;
    return agencyId === agencyFilter;
  };

  const visibleCars = cars.filter((c) => matchesFilter(c.agencyId));
  const visibleBookings = bookings.filter((b) => matchesFilter(bookingAgencyId(b, cars)));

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
              <ShieldCheck size={17} /> Panneau d&apos;administration
            </div>
            <h1 className="section-title">Supervision des agences, de la flotte & des réservations</h1>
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
            { label: 'Agences partenaires', value: agencies.length },
            { label: 'Véhicules en stock (unités)', value: global.units },
            { label: 'Loués actuellement', value: global.rented, color: '#d97706' },
            { label: 'Restants disponibles', value: global.remaining, color: '#009900' },
            { label: 'Locations réalisées via le site', value: global.rentals },
            { label: "Chiffre d'affaires", value: `${global.revenue} MAD` },
          ]}
        />

        {showAddForm && <CarForm agencies={agencies} onCreate={handleCreateCar} />}

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div className="vehicle-tabs" style={{ margin: 0 }}>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'fleet' ? 'active' : ''}`}
              onClick={() => setActiveTab('fleet')}
            >
              <Car size={17} /> Flotte ({visibleCars.length})
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
              onClick={() => setActiveTab('bookings')}
            >
              <CalendarCheck size={17} /> Réservations ({visibleBookings.length})
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'agencies' ? 'active' : ''}`}
              onClick={() => setActiveTab('agencies')}
            >
              <Building2 size={17} /> Agences ({agencies.length})
            </button>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            {activeTab !== 'agencies' && (
              <select
                className="filter-select"
                value={agencyFilter}
                onChange={(e) => setAgencyFilter(e.target.value)}
              >
                <option value="all">Toutes les agences</option>
                <option value="hq">AtlasCar (siège)</option>
                {agencies.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} — {a.city}
                  </option>
                ))}
              </select>
            )}

            {activeTab === 'fleet' && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Remettre la flotte par défaut ? Les véhicules ajoutés seront perdus.')) {
                    resetDefaultFleet();
                  }
                }}
                className="btn-small"
              >
                <RotateCcw size={14} /> Réinitialiser flotte par défaut
              </button>
            )}
          </div>
        </div>

        {activeTab === 'fleet' && <FleetTable cars={visibleCars} showAgency />}
        {activeTab === 'bookings' && (
          <BookingsTable bookings={visibleBookings} showAgency allowDelete />
        )}
        {activeTab === 'agencies' && <AgenciesPanel />}
      </div>
    </div>
  );
}
