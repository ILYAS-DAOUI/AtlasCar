import React, { useState } from 'react';
import { MOROCCO_AGENCIES, VEHICLE_CATEGORIES } from '../../data/carsData';

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80';

const labelStyle = { fontSize: '0.84rem', fontWeight: 600 };

/**
 * Formulaire d'ajout de véhicule, partagé entre l'espace Admin et l'espace Agence.
 *  - agency   : (dashboard agence) le véhicule appartient à cette agence, dans sa ville
 *  - agencies : (dashboard admin) liste des agences pour choisir le propriétaire
 *  - onCreate : reçoit le véhicule prêt à être enregistré
 */
export default function CarForm({ agency = null, agencies = [], onCreate }) {
  const [ownerId, setOwnerId] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('voiture');
  const [transmission, setTransmission] = useState('Automatique');
  const [fuel, setFuel] = useState('Diesel');
  const [seats, setSeats] = useState(5);
  const [bags, setBags] = useState(2);
  const [pricePerDay, setPricePerDay] = useState(350);
  const [quantity, setQuantity] = useState(3);
  const [available, setAvailable] = useState(true);
  const [selectedCities, setSelectedCities] = useState(['Casablanca', 'Marrakech', 'Rabat']);
  const [image, setImage] = useState(DEFAULT_IMAGE);

  // Propriétaire : l'agence connectée, ou celle choisie par l'admin (vide = siège AtlasCar)
  const owner = agency || agencies.find((a) => a.id === ownerId) || null;

  const handleCityToggle = (city) => {
    setSelectedCities((prev) =>
      prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const catObj = VEHICLE_CATEGORIES.find((c) => c.id === category);

    const cities = owner
      ? [owner.city]
      : selectedCities.length > 0
      ? selectedCities
      : ['Casablanca'];

    onCreate({
      id: `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
      name: name.trim(),
      category,
      categoryLabel: catObj ? catObj.title : 'Voiture',
      transmission,
      fuel,
      seats: Number(seats),
      bags: Number(bags),
      ac: true,
      available,
      pricePerDay: Number(pricePerDay),
      quantity: Math.max(1, Math.floor(Number(quantity) || 1)),
      agencyId: owner ? owner.id : null,
      cities,
      image: image.trim() || DEFAULT_IMAGE,
    });

    setName('');
    setPricePerDay(350);
    setQuantity(3);
    setAvailable(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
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
        {agency ? `Ajouter un véhicule à ${agency.name}` : 'Ajouter un nouveau véhicule au catalogue'}
      </h2>

      <div className="offers-grid" style={{ marginBottom: 14 }}>
        <div className="field-group">
          <label style={labelStyle}>Modèle du véhicule *</label>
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
          <label style={labelStyle}>Catégorie</label>
          <select className="input-box" value={category} onChange={(e) => setCategory(e.target.value)}>
            {VEHICLE_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!agency && (
        <div className="field-group" style={{ marginBottom: 14 }}>
          <label style={labelStyle}>Agence propriétaire</label>
          <select className="input-box" value={ownerId} onChange={(e) => setOwnerId(e.target.value)}>
            <option value="">AtlasCar (siège)</option>
            {agencies.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} — {a.city}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="categories-grid" style={{ marginBottom: 14 }}>
        <div className="field-group">
          <label style={labelStyle}>Prix / jour (MAD)</label>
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
          <label style={labelStyle}>Nombre d&apos;unités en stock</label>
          <input
            type="number"
            min="1"
            max="200"
            className="input-box"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />
        </div>

        <div className="field-group">
          <label style={labelStyle}>Boîte de vitesses</label>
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
          <label style={labelStyle}>Carburant</label>
          <select className="input-box" value={fuel} onChange={(e) => setFuel(e.target.value)}>
            <option value="Diesel">Diesel</option>
            <option value="Essence">Essence</option>
            <option value="Hybride">Hybride</option>
            <option value="Électrique">Électrique</option>
          </select>
        </div>
      </div>

      <div className="categories-grid" style={{ marginBottom: 14 }}>
        <div className="field-group">
          <label style={labelStyle}>Nombre de places</label>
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
          <label style={labelStyle}>Nombre de bagages</label>
          <input
            type="number"
            min="1"
            max="12"
            className="input-box"
            value={bags}
            onChange={(e) => setBags(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label style={labelStyle}>Statut initial</label>
          <select
            className="input-box"
            value={available ? 'true' : 'false'}
            onChange={(e) => setAvailable(e.target.value === 'true')}
          >
            <option value="true">Disponible immédiatement</option>
            <option value="false">Indisponible (bientôt disponible)</option>
          </select>
        </div>
      </div>

      <div className="field-group" style={{ marginBottom: 14 }}>
        <label style={labelStyle}>URL de l&apos;image</label>
        <input
          type="url"
          placeholder="https://..."
          className="input-box"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
      </div>

      {owner ? (
        <p style={{ fontSize: '0.84rem', color: '#4b5563', marginBottom: 18 }}>
          📍 Ce véhicule sera proposé à l&apos;agence de <strong>{owner.city}</strong>.
        </p>
      ) : (
        <div className="field-group" style={{ marginBottom: 18 }}>
          <label style={labelStyle}>Villes où le véhicule est proposé :</label>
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
      )}

      <button type="submit" className="btn-green">
        Enregistrer le véhicule
      </button>
    </form>
  );
}
