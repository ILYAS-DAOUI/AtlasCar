import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import BookingSearchWidget from '../components/BookingSearchWidget';
import { VEHICLE_CATEGORIES, FAQ_ITEMS } from '../data/carsData';

export default function HomePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  useEffect(() => {
    document.title = 'AtlasCar Maroc | Location de voitures et utilitaires';
  }, []);

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div>
      <section className="hero-section">
        <div className="container">
          <div className="hero-banner-text">
            <strong>Pour vos départs au Maroc :</strong> anticipez et préparez votre voyage
          </div>
          <BookingSearchWidget />
        </div>
      </section>

      <div className="quick-bar">
        <div className="container quick-bar-grid">
          <Link to="/mes-reservations" className="quick-link">
            <span>Gérez votre réservation</span>
            <ArrowRight size={16} />
          </Link>
          <Link to="/bons-plans" className="quick-link">
            <span>Programme de fidélité</span>
            <ArrowRight size={16} />
          </Link>
          <Link to="/bons-plans" className="quick-link">
            <span>Voir tous les bons plans</span>
            <ArrowRight size={16} />
          </Link>
          <Link to="/contact" className="quick-link">
            <span>Contactez-nous</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <section className="section-block">
        <div className="container">
          <h2 className="section-title">Location voiture et utilitaire: les offres du moment</h2>
          <p className="section-subtitle">
            Profitez de nos promotions exclusives dans toutes nos agences au Maroc.
          </p>

          <div className="offers-grid">
            <Link
              to="/bons-plans"
              className="offer-card"
              style={{
                backgroundImage:
                  "linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.12)), url('https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80')",
              }}
            >
              <div className="discount-badge">
                Jusqu&apos;à
                <br />
                <span style={{ fontSize: '1.1rem' }}>-10%</span>
                <br />
                de remise
              </div>
              <h3>L&apos;automne s&apos;invite chez AtlasCar !</h3>
            </Link>

            <Link
              to="/bons-plans"
              className="offer-card"
              style={{
                backgroundImage:
                  "linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.15)), url('https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=900&q=80')",
              }}
            >
              <div />
              <h3>Location de voiture longue durée</h3>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-block" style={{ paddingTop: 10 }}>
        <div className="container explore-grid">
          <div className="collage-grid">
            <img
              src="https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=500&q=80"
              alt="Marrakech Koutoubia"
            />
            <img
              className="tall"
              src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=700&q=80"
              alt="Désert Merzouga Maroc"
            />
            <img
              src="https://images.unsplash.com/photo-1553244975-2b25c5a75f05?auto=format&fit=crop&w=500&q=80"
              alt="Chefchaouen Maroc"
            />
            <img
              src="https://images.unsplash.com/photo-1569383746724-6f1b882b8f46?auto=format&fit=crop&w=500&q=80"
              alt="Fès Artisanat"
            />
            <img
              src="https://images.unsplash.com/photo-1577147443647-81856d5151af?auto=format&fit=crop&w=500&q=80"
              alt="Essaouira Côte"
            />
          </div>

          <div className="explore-content">
            <div className="kicker">Explorez le Maroc avec AtlasCar</div>
            <h2>
              EXPLOREZ LE MAROC AVEC AtlasCar ET PLANIFIEZ UN VOYAGE RICHE EN DÉCOUVERTES
            </h2>
            <p>
              AtlasCar Maroc vous dévoile les destinations phares pour préparer votre voyage en
              toute sérénité. Réservez votre voiture et partez à la découverte d&apos;un Maroc
              authentique, de Tanger à Ouarzazate en passant par Marrakech, Fès et Agadir.
            </p>
            <Link to="/vehicules" className="btn-yellow">
              En savoir plus
            </Link>
          </div>
        </div>
      </section>

      <section className="section-block categories-bg">
        <div className="container">
          <h2 className="section-title">Location voitures et utilitaires</h2>
          <p className="section-subtitle">Choisissez votre véhicule parmi nos nombreux modèles</p>

          <div className="categories-grid">
            {VEHICLE_CATEGORIES.map((cat) => (
              <div key={cat.id} className="category-card">
                <div>
                  <h3>{cat.title}</h3>
                  <p>{cat.description}</p>
                </div>
                <div>
                  <Link to={`/vehicules?categorie=${cat.id}`} className="voir-plus">
                    Voir plus
                  </Link>
                  <img src={cat.image} alt={cat.title} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: 20 }}>
            FAQ
          </h2>
          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggleFaq(idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
