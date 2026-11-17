import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Tag, Check } from 'lucide-react';

export default function DealsPage() {
  useEffect(() => {
    document.title = 'Bons Plans & Offres Spéciales | AtlasCar Maroc';
  }, []);

  const promos = [
    {
      badge: "Jusqu'à -10%",
      title: "L'automne s'invite chez AtlasCar Maroc",
      desc: 'Réservez votre voiture à l’avance pour vos escapades à Marrakech, Agadir ou Fès et bénéficiez de 10% de remise immédiate.',
      category: 'voiture',
    },
    {
      badge: 'Formule Pro & Particuliers',
      title: 'Location de voiture longue durée (LLD / Moyenne durée)',
      desc: 'Une solution flexible de 1 à 24 mois avec entretien, assurance et véhicule de remplacement inclus partout au Maroc.',
      category: 'prestige',
    },
    {
      badge: 'Week-end Évasion',
      title: 'Forfait Week-end 3 jours au prix de 2',
      desc: 'Partez du vendredi midi au lundi matin avec kilométrage illimité sur toute notre gamme citadine et compacte.',
      category: 'voiture',
    },
  ];

  return (
    <div className="section-block">
      <div className="container">
        <h1 className="section-title">Tous nos bons plans et offres spéciales</h1>
        <p className="section-subtitle">
          Des tarifs préférentiels toute l&apos;année pour vos déplacements personnels et professionnels.
        </p>

        <div className="prefooter-grid">
          {promos.map((p, idx) => (
            <div
              key={idx}
              style={{
                border: '1px solid #e5e7eb',
                borderRadius: 10,
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background: '#ffffff',
              }}
            >
              <div>
                <span className="badge-cat" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Tag size={14} /> {p.badge}
                </span>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '8px 0' }}>{p.title}</h3>
                <p style={{ fontSize: '0.9rem', color: '#4b5563', marginBottom: 16 }}>{p.desc}</p>
                <ul
                  style={{
                    listStyle: 'none',
                    fontSize: '0.84rem',
                    color: '#374151',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                    marginBottom: 20,
                  }}
                >
                  <li style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Check size={15} color="#009900" /> Modification gratuite jusqu&apos;à 48h avant
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Check size={15} color="#009900" /> Assistance routière 24h/24 au Maroc
                  </li>
                </ul>
              </div>

              <Link to={`/vehicules?categorie=${p.category}`} className="btn-yellow">
                Profiter de l&apos;offre
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
