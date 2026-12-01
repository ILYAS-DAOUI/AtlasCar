import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import { CheckCircle2, Shield, Navigation, Baby, ArrowLeft } from 'lucide-react';
import { MOROCCO_AGENCIES } from '../data/carsData';
import { useApp } from '../context/AppContext';
import { carStats, isCarBookable } from '../utils/stats';

export default function BookingPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { cars, bookings, addBooking, currentUser } = useApp();

  const car = cars.find((c) => c.id === id) || cars[0];
  // Stock : le véhicule n'est réservable que s'il reste au moins une unité
  const stock = carStats(car, bookings);
  const bookable = isCarBookable(car, bookings);

  const [city, setCity] = useState(searchParams.get('ville') || car.cities[0] || 'Casablanca');
  const [days, setDays] = useState(3);
  const [driverAge, setDriverAge] = useState('26+');
  const [fullInsurance, setFullInsurance] = useState(false);
  const [gpsOption, setGpsOption] = useState(false);
  const [babySeat, setBabySeat] = useState(false);

  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [totalPrice, setTotalPrice] = useState(car.pricePerDay * 3);
  const [confirmedCode, setConfirmedCode] = useState(null);

  useEffect(() => {
    document.title = `Réservation ${car.name} | AtlasCar Maroc`;
    const base = car.pricePerDay * Number(days || 1);
    const ageFee = driverAge === '21-25' ? 80 * Number(days || 1) : 0;
    const insuranceFee = fullInsurance ? 110 * Number(days || 1) : 0;
    const gpsFee = gpsOption ? 50 * Number(days || 1) : 0;
    const seatFee = babySeat ? 45 * Number(days || 1) : 0;

    setTotalPrice(base + ageFee + insuranceFee + gpsFee + seatFee);
  }, [car, days, driverAge, fullInsurance, gpsOption, babySeat]);

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!bookable) return;
    const bookingReference = `EUR-${Math.floor(100000 + Math.random() * 900000)}`;
    const newBooking = {
      reference: bookingReference,
      carId: car.id,
      carName: car.name,
      carImage: car.image,
      agencyId: car.agencyId ?? null,
      city,
      days: Number(days),
      driverAge,
      fullName,
      email,
      phone,
      licenseNumber,
      options: {
        fullInsurance,
        gpsOption,
        babySeat,
      },
      totalPrice,
      status: 'Confirmée',
      createdAt: new Date().toLocaleDateString('fr-FR'),
    };

    addBooking(newBooking);
    setConfirmedCode(bookingReference);
  };

  if (confirmedCode) {
    return (
      <div className="section-block">
        <div className="container" style={{ maxWidth: 640 }}>
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #d1fae5',
              borderRadius: 12,
              padding: 32,
              textAlign: 'center',
              boxShadow: '0 10px 25px rgba(0,0,0,0.06)',
            }}
          >
            <CheckCircle2 size={54} color="#009900" style={{ margin: '0 auto 14px' }} />
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 8 }}>
              Réservation confirmée !
            </h1>
            <p style={{ color: '#4b5563', marginBottom: 16 }}>
              Merci <strong>{fullName}</strong>. Votre véhicule <strong>{car.name}</strong> est
              réservé à l&apos;agence de <strong>{city}</strong>.
            </p>
            <div
              style={{
                background: '#f3f4f6',
                padding: '12px 18px',
                borderRadius: 8,
                fontWeight: 800,
                fontSize: '1.1rem',
                marginBottom: 22,
              }}
            >
              Numéro de dossier : <span style={{ color: '#009900' }}>{confirmedCode}</span>
            </div>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button
                type="button"
                className="btn-green"
                onClick={() => navigate('/mes-reservations')}
              >
                Voir mes réservations
              </button>
              <Link to="/" className="btn-yellow">
                Retour à l&apos;accueil
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section-block">
      <div className="container">
        <Link
          to="/vehicules"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            color: '#009900',
            fontWeight: 600,
            marginBottom: 18,
          }}
        >
          <ArrowLeft size={16} /> Retour aux véhicules
        </Link>

        <div className="explore-grid" style={{ alignItems: 'start' }}>
          <form
            onSubmit={handleConfirmBooking}
            style={{
              background: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: 10,
              padding: 24,
            }}
          >
            <h1 className="section-title" style={{ marginBottom: 18 }}>
              Finalisez votre réservation
            </h1>

            <div className="offers-grid" style={{ marginBottom: 16 }}>
              <div className="field-group">
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Agence de départ</label>
                <select
                  className="input-box"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  {MOROCCO_AGENCIES.filter(
                    (m) => car.cities.length === 0 || car.cities.includes(m.city)
                  ).map((m) => (
                    <option key={m.city} value={m.city}>
                      {m.city}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Durée (en jours)</label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  className="input-box"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="field-group" style={{ marginBottom: 18 }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Âge du conducteur</label>
              <select
                className="input-box"
                value={driverAge}
                onChange={(e) => setDriverAge(e.target.value)}
              >
                <option value="26+">26 ans et plus (Aucun supplément)</option>
                <option value="21-25">21 à 25 ans (+80 MAD / jour)</option>
              </select>
            </div>

            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 10 }}>
              Options supplémentaires
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
              <label className="checkbox-inline">
                <input
                  type="checkbox"
                  checked={fullInsurance}
                  onChange={(e) => setFullInsurance(e.target.checked)}
                />
                <Shield size={16} color="#009900" />
                <span>Protection Tous Risques Zéro Franchise (+110 MAD/jour)</span>
              </label>

              <label className="checkbox-inline">
                <input
                  type="checkbox"
                  checked={gpsOption}
                  onChange={(e) => setGpsOption(e.target.checked)}
                />
                <Navigation size={16} color="#009900" />
                <span>Système de navigation GPS Maroc (+50 MAD/jour)</span>
              </label>

              <label className="checkbox-inline">
                <input
                  type="checkbox"
                  checked={babySeat}
                  onChange={(e) => setBabySeat(e.target.checked)}
                />
                <Baby size={16} color="#009900" />
                <span>Siège auto enfant / bébé (+45 MAD/jour)</span>
              </label>
            </div>

            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 10 }}>
              Informations du conducteur principal
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
              <input
                type="text"
                placeholder="Nom et prénom complet"
                className="input-box"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Adresse e-mail"
                className="input-box"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="tel"
                placeholder="Téléphone (ex: +212 6 00 00 00 00)"
                className="input-box"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Numéro de permis de conduire"
                className="input-box"
                value={licenseNumber}
                onChange={(e) => setLicenseNumber(e.target.value)}
                required
              />
            </div>

            {!bookable && (
              <p
                style={{
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#b91c1c',
                  padding: 10,
                  borderRadius: 6,
                  fontSize: '0.86rem',
                  marginBottom: 12,
                }}
              >
                Ce véhicule n&apos;est plus disponible à la réservation (stock épuisé ou
                indisponible).
              </p>
            )}

            <button
              type="submit"
              className="btn-yellow"
              style={{ width: '100%', opacity: bookable ? 1 : 0.5 }}
              disabled={!bookable}
            >
              Confirmer la réservation ({totalPrice} MAD)
            </button>
          </form>

          <div
            style={{
              background: '#f9fafb',
              border: '1px solid #e5e7eb',
              borderRadius: 10,
              padding: 22,
            }}
          >
            <img
              src={car.image}
              alt={car.name}
              style={{ width: '100%', height: 190, objectFit: 'cover', borderRadius: 8 }}
            />
            <span className="badge-cat" style={{ marginTop: 14 }}>
              {car.categoryLabel}
            </span>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: 8 }}>{car.name}</h2>
            <p style={{ fontSize: '0.88rem', color: '#4b5563', marginBottom: 16 }}>
              {car.transmission} • {car.fuel} • {car.seats} places • Climatisation
            </p>

            <div
              style={{
                borderTop: '1px solid #e5e7eb',
                paddingTop: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                fontSize: '0.9rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Tarif journalier :</span>
                <strong>{car.pricePerDay} MAD</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Durée sélectionnée :</span>
                <strong>{days} jour(s)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Unités restantes :</span>
                <strong>{stock.remaining}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Agence :</span>
                <strong>{city}</strong>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderTop: '1px solid #d1d5db',
                  paddingTop: 12,
                  marginTop: 6,
                  fontSize: '1.15rem',
                }}
              >
                <strong>Total TTC :</strong>
                <strong style={{ color: '#009900' }}>{totalPrice} MAD</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
