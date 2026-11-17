import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  Car,
  CalendarCheck,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOROCCO_AGENCIES, VEHICLE_CATEGORIES } from '../data/carsData';

export default function AdminDashboardPage() {
  const {
    cars,
    addCar,
    toggleCarAvailability,
    updateCarPrice,
    deleteCar,
    resetDefaultFleet,
    bookings,
    cancelBooking,
    currentUser,
  } = useApp();

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('fleet');
  const [showAddForm, setShowAddForm] = useState(false);

  const [name, setName] = useState('');
  const [category, setCategory] = useState('voiture');
  const [transmission, setTransmission] = useState('Automatique');
  const [fuel, setFuel] = useState('Diesel');
  const [seats, setSeats] = useState(5);
  const [bags, setBags] = useState(2);
  const [pricePerDay, setPricePerDay] = useState(350);
  const [available, setAvailable] = useState(true);
  const [selectedCities, setSelectedCities] = useState(['Casablanca', 'Marrakech', 'Rabat']);
  const [image, setImage] = useState(
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80'
  );

  useEffect(() => {
    document.title = 'Dashboard Admin | AtlasCar Maroc';
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  if (!currentUser || currentUser.role !== 'admin') {
    return null;
  }

  const handleCityToggle = (city) => {
    setSelectedCities((prev) =>
      prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city]
    );
  };

  const handleCreateCar = (e) => {
    e.preventDefault();
    const catObj = VEHICLE_CATEGORIES.find((c) => c.id === category);
    const newCar = {
      id: `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
      name,
      category,
      categoryLabel: catObj ? catObj.title : 'Voiture',
      transmission,
      fuel,
      seats: Number(seats),
      bags: Number(bags),
      ac: true,
      available,
      pricePerDay: Number(pricePerDay),
      cities: selectedCities.length > 0 ? selectedCities : ['Casablanca'],
      image:
        image.trim() ||
        'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
    };

    addCar(newCar);
    setName('');
    setPricePerDay(350);
    setAvailable(true);
    setShowAddForm(false);
  };

  const availableCount = cars.filter((c) => c.available !== false).length;
  const unavailableCount = cars.length - availableCount;
  const totalRevenue = bookings.reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);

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
            <h1 className="section-title">Gestion de la flotte & des réservations</h1>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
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
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Total Flotte</div>
            <div className="stat-value">{cars.length} véhicules</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Disponibles à la location</div>
            <div className="stat-value" style={{ color: '#009900' }}>
              {availableCount}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Indisponibles / Loués</div>
            <div className="stat-value" style={{ color: '#dc2626' }}>
              {unavailableCount}
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Chiffre d&apos;affaires réservations</div>
            <div className="stat-value">{totalRevenue} MAD</div>
          </div>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleCreateCar}
            style={{
              background: '#ffffff',
              border: '1px solid #d1d5db',
              borderRadius: 12,
              padding: 24,
              marginBottom: 28,
              boxShadow: '0 8px 20px rgba(0,0,0,0.05)',
            }}
          >
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 16 }}>
              Ajouter un nouveau véhicule au catalogue
            </h2>

            <div className="offers-grid" style={{ marginBottom: 14 }}>
              <div className="field-group">
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Modèle du véhicule *</label>
                <input
                  type="text"
                  placeholder="Ex: Volkswagen Golf 8 GTD"
                  className="input-box"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="field-group">
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Catégorie</label>
                <select
                  className="input-box"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {VEHICLE_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="categories-grid" style={{ marginBottom: 14 }}>
              <div className="field-group">
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Prix / jour (MAD)</label>
                <input
                  type="number"
                  min="100"
                  className="input-box"
                  value={pricePerDay}
                  onChange={(e) => setPricePerDay(e.target.value)}
                  required
                />
              </div>

              <div className="field-group">
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Boîte de vitesses</label>
                <select
                  className="input-box"
                  value={transmission}
                  onChange={(e) => setTransmission(e.target.value)}
                >
                  <option value="Automatique">Automatique</option>
                  <option value="Manuelle">Manuelle</option>
                </select>
              </div>

              <div className="field-group">
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Carburant</label>
                <select
                  className="input-box"
                  value={fuel}
                  onChange={(e) => setFuel(e.target.value)}
                >
                  <option value="Diesel">Diesel</option>
                  <option value="Essence">Essence</option>
                  <option value="Hybride">Hybride</option>
                  <option value="Électrique">Électrique</option>
                </select>
              </div>

              <div className="field-group">
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Statut initial</label>
                <select
                  className="input-box"
                  value={available ? 'true' : 'false'}
                  onChange={(e) => setAvailable(e.target.value === 'true')}
                >
                  <option value="true">Disponible immédiatement</option>
                  <option value="false">Indisponible (Bientôt disponible)</option>
                </select>
              </div>
            </div>

            <div className="offers-grid" style={{ marginBottom: 14 }}>
              <div className="field-group">
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Nombre de places</label>
                <input
                  type="number"
                  min="2"
                  max="9"
                  className="input-box"
                  value={seats}
                  onChange={(e) => setSeats(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Nombre de bagages</label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  className="input-box"
                  value={bags}
                  onChange={(e) => setBags(e.target.value)}
                />
              </div>
            </div>

            <div className="field-group" style={{ marginBottom: 14 }}>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>URL de l&apos;image</label>
              <input
                type="url"
                placeholder="https://..."
                className="input-box"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>

            <div className="field-group" style={{ marginBottom: 18 }}>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Agences / Villes où le véhicule est proposé :
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 4 }}>
                {MOROCCO_AGENCIES.map((m) => (
                  <label
                    key={m.city}
                    className="checkbox-inline"
                    style={{
                      background: '#f3f4f6',
                      padding: '5px 10px',
                      borderRadius: 6,
                      fontSize: '0.82rem',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedCities.includes(m.city)}
                      onChange={() => handleCityToggle(m.city)}
                    />
                    {m.city}
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-green">
              Enregistrer le véhicule dans la flotte
            </button>
          </form>
        )}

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
              <Car size={17} /> Gestion de la Flotte ({cars.length})
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
              onClick={() => setActiveTab('bookings')}
            >
              <CalendarCheck size={17} /> Réservations Clients ({bookings.length})
            </button>
          </div>

          {activeTab === 'fleet' && (
            <button
              type="button"
              onClick={resetDefaultFleet}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: '#ffffff',
                border: '1px solid #d1d5db',
                borderRadius: 6,
                padding: '8px 12px',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={14} /> Réinitialiser flotte par défaut
            </button>
          )}
        </div>

        {activeTab === 'fleet' ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Véhicule</th>
                  <th>Catégorie</th>
                  <th>Specs</th>
                  <th>Prix / Jour (MAD)</th>
                  <th>Disponibilité</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cars.map((car) => {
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
                              {car.cities.slice(0, 3).join(', ')}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge-cat">{car.categoryLabel}</span>
                      </td>
                      <td style={{ fontSize: '0.82rem', color: '#4b5563' }}>
                        {car.transmission} • {car.fuel}
                      </td>
                      <td>
                        <input
                          type="number"
                          value={car.pricePerDay}
                          onChange={(e) => updateCarPrice(car.id, e.target.value)}
                          style={{
                            width: 85,
                            padding: '5px 8px',
                            border: '1px solid #d1d5db',
                            borderRadius: 5,
                            fontWeight: 700,
                          }}
                        />
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => toggleCarAvailability(car.id)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            padding: '6px 12px',
                            borderRadius: 999,
                            border: 'none',
                            fontWeight: 700,
                            fontSize: '0.78rem',
                            cursor: 'pointer',
                            background: isAvailable ? '#dcfce7' : '#fee2e2',
                            color: isAvailable ? '#166534' : '#991b1b',
                          }}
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
                          onClick={() => deleteCar(car.id)}
                          style={{
                            background: '#fee2e2',
                            color: '#b91c1c',
                            border: 'none',
                            borderRadius: 6,
                            padding: '7px 10px',
                            cursor: 'pointer',
                          }}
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
        ) : (
          <div className="admin-table-wrap">
            {bookings.length === 0 ? (
              <div style={{ padding: 36, textAlign: 'center', color: '#6b7280' }}>
                Aucune réservation client enregistrée pour le moment.
              </div>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Réf.</th>
                    <th>Client</th>
                    <th>Véhicule</th>
                    <th>Agence & Durée</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.reference}>
                      <td>
                        <strong>{b.reference}</strong>
                      </td>
                      <td>
                        <div>{b.fullName}</div>
                        <div style={{ fontSize: '0.78rem', color: '#6b7280' }}>{b.phone}</div>
                      </td>
                      <td>{b.carName}</td>
                      <td>
                        {b.city} ({b.days} j)
                      </td>
                      <td>
                        <strong style={{ color: '#009900' }}>{b.totalPrice} MAD</strong>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => cancelBooking(b.reference)}
                          style={{
                            background: '#fee2e2',
                            color: '#b91c1c',
                            border: 'none',
                            borderRadius: 6,
                            padding: '6px 10px',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
