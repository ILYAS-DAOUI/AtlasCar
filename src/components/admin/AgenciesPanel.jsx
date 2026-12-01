import React, { useState } from 'react';
import { Trash2, KeyRound, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MOROCCO_AGENCIES } from '../../data/carsData';
import { fleetStats, bookingTotals, bookingAgencyId } from '../../utils/stats';

const labelStyle = { fontSize: '0.84rem', fontWeight: 600 };

// Onglet « Agences » du dashboard Admin : création des comptes + statistiques par agence
export default function AgenciesPanel() {
  const { agencies, cars, bookings, addAgency, deleteAgency, updateAgencyPassword } = useApp();

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [city, setCity] = useState(MOROCCO_AGENCIES[0].city);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [created, setCreated] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 4) {
      setError('Le mot de passe doit contenir au moins 4 caractères.');
      return;
    }

    const result = addAgency({ name, city, email, password });
    if (!result.success) {
      setError(result.message);
      return;
    }

    setCreated({ ...result.agency, password });
    setName('');
    setEmail('');
    setPassword('');
    setShowForm(false);
  };

  const handleDelete = (agency) => {
    const count = cars.filter((c) => c.agencyId === agency.id).length;
    if (
      window.confirm(
        `Supprimer l'agence « ${agency.name} » et ses ${count} véhicule(s) du catalogue ?`
      )
    ) {
      deleteAgency(agency.id);
    }
  };

  const handleResetPassword = (agency) => {
    const next = window.prompt(`Nouveau mot de passe pour « ${agency.name} » (min. 4 caractères) :`);
    if (next && next.length >= 4) {
      updateAgencyPassword(agency.id, next);
      window.alert('Mot de passe modifié.');
    } else if (next !== null) {
      window.alert('Mot de passe trop court : aucune modification.');
    }
  };

  // Lignes du tableau : chaque agence + le siège AtlasCar s'il possède des véhicules
  const statsFor = (agencyId) => ({
    ...fleetStats(
      cars.filter((c) => (c.agencyId || null) === agencyId),
      bookings
    ),
    ...bookingTotals(bookings.filter((b) => (bookingAgencyId(b, cars) || null) === agencyId)),
  });

  const rows = agencies.map((agency) => ({ agency, stats: statsFor(agency.id) }));

  const hqCars = cars.filter((c) => !c.agencyId);
  const hqStats = statsFor(null);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 14 }}>
        <button
          type="button"
          className="btn-yellow"
          style={{ padding: '10px 18px' }}
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} /> {showForm ? 'Fermer le formulaire' : 'Créer une agence'}
        </button>
      </div>

      {created && (
        <div
          style={{
            background: '#f0fdf4',
            border: '1px solid #bbf7d0',
            color: '#166534',
            borderRadius: 10,
            padding: 16,
            marginBottom: 18,
            fontSize: '0.9rem',
          }}
        >
          <strong>Agence « {created.name} » créée.</strong> Transmettez ces accès au propriétaire :
          <br />
          E-mail : <code>{created.email}</code> • Code agence : <code>{created.code}</code> • Mot
          de passe : <code>{created.password}</code>
          <br />
          <button
            type="button"
            onClick={() => setCreated(null)}
            style={{
              marginTop: 8,
              background: 'transparent',
              border: 'none',
              color: '#166534',
              textDecoration: 'underline',
              cursor: 'pointer',
            }}
          >
            Masquer
          </button>
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          style={{
            background: '#ffffff',
            border: '1px solid #d1d5db',
            borderRadius: 12,
            padding: 24,
            marginBottom: 24,
          }}
        >
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 16 }}>
            Nouvelle agence partenaire
          </h2>

          {error && (
            <div
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#b91c1c',
                padding: 10,
                borderRadius: 6,
                fontSize: '0.84rem',
                marginBottom: 14,
              }}
            >
              {error}
            </div>
          )}

          <div className="offers-grid" style={{ marginBottom: 14 }}>
            <div className="field-group">
              <label style={labelStyle}>Nom de l&apos;agence *</label>
              <input
                type="text"
                className="input-box"
                placeholder="Ex: Atlas Fès Location"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="field-group">
              <label style={labelStyle}>Ville</label>
              <select className="input-box" value={city} onChange={(e) => setCity(e.target.value)}>
                {MOROCCO_AGENCIES.map((m) => (
                  <option key={m.city} value={m.city}>
                    {m.city}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="offers-grid" style={{ marginBottom: 18 }}>
            <div className="field-group">
              <label style={labelStyle}>E-mail de connexion *</label>
              <input
                type="email"
                className="input-box"
                placeholder="agence@exemple.ma"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="field-group">
              <label style={labelStyle}>Mot de passe *</label>
              <input
                type="text"
                className="input-box"
                placeholder="Min. 4 caractères"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-green">
            Créer le compte agence (le code d&apos;accès est généré automatiquement)
          </button>
        </form>
      )}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Agence</th>
              <th>Accès</th>
              <th>Modèles</th>
              <th>Stock</th>
              <th>Loués</th>
              <th>Restants</th>
              <th>Locations réalisées</th>
              <th>Chiffre d&apos;affaires</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ agency, stats }) => (
              <tr key={agency.id}>
                <td>
                  <strong>{agency.name}</strong>
                  <div style={{ fontSize: '0.76rem', color: '#6b7280' }}>{agency.city}</div>
                </td>
                <td style={{ fontSize: '0.82rem' }}>
                  {agency.email}
                  <div>
                    Code : <code>{agency.code}</code>
                  </div>
                </td>
                <td>{stats.models}</td>
                <td>{stats.units}</td>
                <td>
                  <strong>{stats.rented}</strong>
                </td>
                <td>
                  <span className={stats.remaining > 0 ? 'pill pill-green' : 'pill pill-red'}>
                    {stats.remaining}
                  </span>
                </td>
                <td>{stats.rentals}</td>
                <td>
                  <strong style={{ color: '#009900' }}>{stats.revenue} MAD</strong>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className="btn-small"
                      onClick={() => handleResetPassword(agency)}
                      title="Changer le mot de passe"
                    >
                      <KeyRound size={14} /> Mot de passe
                    </button>
                    <button
                      type="button"
                      className="btn-icon-danger"
                      onClick={() => handleDelete(agency)}
                      title="Supprimer l'agence"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {hqCars.length > 0 && (
              <tr>
                <td>
                  <strong>AtlasCar (siège)</strong>
                  <div style={{ fontSize: '0.76rem', color: '#6b7280' }}>Véhicules sans agence</div>
                </td>
                <td style={{ fontSize: '0.82rem', color: '#6b7280' }}>—</td>
                <td>{hqStats.models}</td>
                <td>{hqStats.units}</td>
                <td>
                  <strong>{hqStats.rented}</strong>
                </td>
                <td>
                  <span className={hqStats.remaining > 0 ? 'pill pill-green' : 'pill pill-red'}>
                    {hqStats.remaining}
                  </span>
                </td>
                <td>{hqStats.rentals}</td>
                <td>
                  <strong style={{ color: '#009900' }}>{hqStats.revenue} MAD</strong>
                </td>
                <td>—</td>
              </tr>
            )}

            {rows.length === 0 && hqCars.length === 0 && (
              <tr>
                <td colSpan={9} style={{ textAlign: 'center', color: '#6b7280', padding: 30 }}>
                  Aucune agence. Créez la première avec le bouton ci-dessus.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
