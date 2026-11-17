import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, Truck, MapPin, Calendar } from 'lucide-react';
import { MOROCCO_AGENCIES } from '../data/carsData';

export default function BookingSearchWidget({ initialCity = '', initialCategory = 'voiture' }) {
  const navigate = useNavigate();

  const [vehicleType, setVehicleType] = useState(initialCategory);
  const [pickupLocation, setPickupLocation] = useState(initialCity);
  const [sameReturn, setSameReturn] = useState(true);
  const [returnLocation, setReturnLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('2026-11-15T10:00');
  const [returnDate, setReturnDate] = useState('2026-11-18T10:00');
  const [age, setAge] = useState('26+');
  const [residence, setResidence] = useState('Maroc');

  const allCities = MOROCCO_AGENCIES.map((item) => item.city);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (vehicleType) params.set('categorie', vehicleType);
    if (pickupLocation) params.set('ville', pickupLocation);
    if (pickupDate) params.set('depart', pickupDate);
    if (returnDate) params.set('retour', returnDate);
    if (age) params.set('age', age);

    navigate(`/vehicules?${params.toString()}`);
  };

  return (
    <div className="booking-card">
      <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#111827' }}>
        Quel type de véhicule ?
      </div>

      <div className="vehicle-tabs">
        <button
          type="button"
          className={`tab-btn ${vehicleType === 'voiture' ? 'active' : ''}`}
          onClick={() => setVehicleType('voiture')}
        >
          <Car size={18} />
          Voitures
        </button>
        <button
          type="button"
          className={`tab-btn ${vehicleType === 'utilitaire' ? 'active' : ''}`}
          onClick={() => setVehicleType('utilitaire')}
        >
          <Truck size={18} />
          Utilitaires
        </button>
      </div>

      <form onSubmit={handleSearch}>
        <div className="booking-grid">
          <div className="field-group">
            <div className="field-label-row">
              <span>Départ et lieu de retour</span>
              <label className="checkbox-inline">
                <input
                  type="checkbox"
                  checked={sameReturn}
                  onChange={(e) => setSameReturn(e.target.checked)}
                />
                Retour dans la même agence
              </label>
            </div>

            <div className="input-box">
              <MapPin size={18} color="#009900" />
              <select
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
              >
                <option value="">Départ et lieu de retour (Toutes les villes)</option>
                {allCities.map((city) => (
                  <option key={city} value={city}>
                    {city} - Centre & Aéroport
                  </option>
                ))}
              </select>
            </div>

            {!sameReturn && (
              <div className="input-box" style={{ marginTop: 6 }}>
                <MapPin size={18} color="#6b7280" />
                <select
                  value={returnLocation}
                  onChange={(e) => setReturnLocation(e.target.value)}
                >
                  <option value="">Choisir l&apos;agence de retour</option>
                  {allCities.map((city) => (
                    <option key={city} value={city}>
                      {city} - Centre & Aéroport
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="field-group">
            <div className="field-label-row">
              <span>Date et heure de départ</span>
            </div>
            <div className="input-box">
              <Calendar size={17} color="#6b7280" />
              <input
                type="datetime-local"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="field-group">
            <div className="field-label-row">
              <span>Date et heure de retour</span>
            </div>
            <div className="input-box">
              <Calendar size={17} color="#6b7280" />
              <input
                type="datetime-local"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                required
              />
            </div>
          </div>
        </div>

        <div className="booking-bottom-row">
          <div className="meta-selectors">
            <label className="inline-select">
              <span>Mon âge</span>
              <select value={age} onChange={(e) => setAge(e.target.value)}>
                <option value="21-25">21-25</option>
                <option value="26+">26+</option>
              </select>
            </label>

            <label className="inline-select">
              <span>Je réside en</span>
              <select value={residence} onChange={(e) => setResidence(e.target.value)}>
                <option value="Maroc">Maroc</option>
                <option value="France">France</option>
                <option value="Espagne">Espagne</option>
                <option value="Belgique">Belgique</option>
                <option value="Autre">Autre</option>
              </select>
            </label>
          </div>

          <button type="submit" className="btn-yellow">
            Rechercher
          </button>
        </div>
      </form>
    </div>
  );
}
