import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Users, Briefcase, Fuel, Settings2, MapPin, SlidersHorizontal, Ban } from 'lucide-react';
import { MOROCCO_AGENCIES, VEHICLE_CATEGORIES } from '../data/carsData';
import { useApp } from '../context/AppContext';
import { carStats, isCarBookable } from '../utils/stats';

export default function VehiclesPage() {
  const { cars, bookings } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('categorie') || 'all'
  );
  const [selectedCity, setSelectedCity] = useState(searchParams.get('ville') || '');
  const [transmission, setTransmission] = useState('all');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortOrder, setSortOrder] = useState('asc');
  const [filteredCars, setFilteredCars] = useState(cars);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const catParam = searchParams.get('categorie') || 'all';
    const cityParam = searchParams.get('ville') || '';
    setSelectedCategory(catParam);
    setSelectedCity(cityParam);
  }, [searchParams]);

  useEffect(() => {
    document.title = 'Nos Véhicules | AtlasCar Maroc';
    setLoading(true);

    const timer = setTimeout(() => {
      let result = [...cars];

      if (selectedCategory && selectedCategory !== 'all') {
        result = result.filter((car) => car.category === selectedCategory);
      }

      if (selectedCity) {
        result = result.filter((car) => car.cities.includes(selectedCity));
      }

      if (transmission !== 'all') {
        result = result.filter((car) => car.transmission === transmission);
      }

      if (onlyAvailable) {
        result = result.filter((car) => isCarBookable(car, bookings));
      }

      result.sort((a, b) =>
        sortOrder === 'asc' ? a.pricePerDay - b.pricePerDay : b.pricePerDay - a.pricePerDay
      );

      setFilteredCars(result);
      setLoading(false);
    }, 150);

    return () => clearTimeout(timer);
  }, [cars, bookings, selectedCategory, selectedCity, transmission, onlyAvailable, sortOrder]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('categorie');
    else next.set('categorie', cat);
    setSearchParams(next);
  };

  const handleCityChange = (city) => {
    setSelectedCity(city);
    const next = new URLSearchParams(searchParams);
    if (!city) next.delete('ville');
    else next.set('ville', city);
    setSearchParams(next);
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedCity('');
    setTransmission('all');
    setOnlyAvailable(false);
    setSortOrder('asc');
    setSearchParams({});
  };

  return (
    <div className="section-block">
      <div className="container">
        <div style={{ marginBottom: 24 }}>
          <h1 className="section-title">Nos voitures et utilitaires disponibles au Maroc</h1>
          <p className="section-subtitle">
            {selectedCity
              ? `Véhicules disponibles à ${selectedCity}`
              : 'Sélectionnez votre véhicule et réservez en quelques clics'}
          </p>
        </div>

        <div className="catalog-layout">
          <aside className="filter-sidebar">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontWeight: 700,
                marginBottom: 16,
              }}
            >
              <SlidersHorizontal size={18} color="#009900" />
              <span>Filtrer les résultats</span>
            </div>

            <div className="field-group" style={{ marginBottom: 16 }}>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Catégorie</label>
              <select
                className="input-box"
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
              >
                <option value="all">Toutes les catégories</option>
                {VEHICLE_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group" style={{ marginBottom: 16 }}>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Agence / Ville</label>
              <select
                className="input-box"
                value={selectedCity}
                onChange={(e) => handleCityChange(e.target.value)}
              >
                <option value="">Toutes les villes</option>
                {MOROCCO_AGENCIES.map((m) => (
                  <option key={m.city} value={m.city}>
                    {m.city}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group" style={{ marginBottom: 16 }}>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Boîte de vitesses</label>
              <select
                className="input-box"
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
              >
                <option value="all">Toutes</option>
                <option value="Manuelle">Manuelle</option>
                <option value="Automatique">Automatique</option>
              </select>
            </div>

            <div className="field-group" style={{ marginBottom: 16 }}>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>Trier par prix</label>
              <select
                className="input-box"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="asc">Prix croissant</option>
                <option value="desc">Prix décroissant</option>
              </select>
            </div>

            <div style={{ marginBottom: 18 }}>
              <label className="checkbox-inline" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                />
                Disponibles uniquement
              </label>
            </div>

            <button
              type="button"
              onClick={resetFilters}
              style={{
                width: '100%',
                padding: '9px',
                borderRadius: 6,
                border: '1px solid #d1d5db',
                background: '#ffffff',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Réinitialiser les filtres
            </button>
          </aside>

          <div>
            {loading ? (
              <div style={{ padding: 40, textAlign: 'center', color: '#6b7280' }}>
                Recherche des meilleurs tarifs AtlasCar...
              </div>
            ) : filteredCars.length === 0 ? (
              <div
                style={{
                  padding: 40,
                  textAlign: 'center',
                  background: '#f9fafb',
                  borderRadius: 8,
                  border: '1px solid #e5e7eb',
                }}
              >
                <p style={{ fontWeight: 700, marginBottom: 8 }}>
                  Aucun véhicule ne correspond exactement à ces critères.
                </p>
                <button type="button" className="btn-green" onClick={resetFilters}>
                  Afficher toute la flotte
                </button>
              </div>
            ) : (
              <div className="cars-grid">
                {filteredCars.map((car) => {
                  const stock = carStats(car, bookings);
                  const isAvailable = isCarBookable(car, bookings);
                  return (
                    <div key={car.id} className={`car-card ${!isAvailable ? 'unavailable' : ''}`}>
                      <img src={car.image} alt={car.name} className="car-card-img" />
                      <div className="car-card-body">
                        <div>
                          <span className="badge-cat">{car.categoryLabel}</span>
                          {!isAvailable && (
                            <span className="badge-unavailable">Indisponible actuellement</span>
                          )}
                        </div>
                        <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{car.name}</h3>

                        <div className="car-specs">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Users size={15} /> {car.seats} places
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Briefcase size={15} /> {car.bags} bagages
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Settings2 size={15} /> {car.transmission}
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Fuel size={15} /> {car.fuel}
                          </span>
                        </div>

                        <div
                          style={{
                            fontSize: '0.78rem',
                            color: '#6b7280',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 4,
                          }}
                        >
                          <MapPin size={14} color="#009900" />
                          <span>Disponible à : {car.cities.slice(0, 4).join(', ')}...</span>
                        </div>
                        {isAvailable && stock.remaining <= 2 && (
                          <div style={{ fontSize: '0.78rem', color: '#b45309', fontWeight: 600 }}>
                            Plus que {stock.remaining} disponible(s)
                          </div>
                        )}

                        <div className="car-card-footer">
                          <div className="price-tag">
                            {car.pricePerDay} MAD <span>/ jour</span>
                          </div>
                          {isAvailable ? (
                            <Link
                              to={`/reservation/${car.id}${
                                selectedCity ? `?ville=${encodeURIComponent(selectedCity)}` : ''
                              }`}
                              className="btn-yellow"
                              style={{ padding: '10px 18px' }}
                            >
                              Réserver
                            </Link>
                          ) : (
                            <button
                              type="button"
                              disabled
                              style={{
                                padding: '10px 16px',
                                borderRadius: 6,
                                border: '1px solid #d1d5db',
                                background: '#e5e7eb',
                                color: '#6b7280',
                                fontWeight: 700,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 6,
                                cursor: 'not-allowed',
                              }}
                            >
                              <Ban size={15} /> Complet
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
