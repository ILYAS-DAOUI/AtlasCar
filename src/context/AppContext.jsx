import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_CARS_FLEET, DEMO_AGENCIES } from '../data/carsData';

const AppContext = createContext();

export const ADMIN_EMAIL = 'admin@AtlasCar.ma';
const ADMIN_PASSWORD = 'admin123';

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

// Anciennes données (sans stock ni agence) : on complète les champs manquants
const normalizeCar = (car) => ({
  ...car,
  quantity: Number(car.quantity ?? 3),
  agencyId: car.agencyId ?? null,
});

export function AppProvider({ children }) {
  // On ignore les entrées vides/corrompues (ex: ancien tableau avec un "trou" sauvegardé en null)
  const [cars, setCars] = useState(() =>
    readStorage('AtlasCar_fleet', INITIAL_CARS_FLEET)
      .filter((car) => car && car.id)
      // doublons d'id (même véhicule enregistré deux fois) : on garde le premier
      .filter((car, index, all) => all.findIndex((c) => c.id === car.id) === index)
      .map(normalizeCar)
  );

  const [agencies, setAgencies] = useState(() =>
    readStorage('AtlasCar_agencies', DEMO_AGENCIES)
  );

  const [bookings, setBookings] = useState(() => readStorage('AtlasCar_bookings', []));

  const [currentUser, setCurrentUser] = useState(() => readStorage('AtlasCar_user', null));

  useEffect(() => {
    localStorage.setItem('AtlasCar_fleet', JSON.stringify(cars));
  }, [cars]);

  useEffect(() => {
    localStorage.setItem('AtlasCar_agencies', JSON.stringify(agencies));
  }, [agencies]);

  useEffect(() => {
    localStorage.setItem('AtlasCar_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('AtlasCar_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('AtlasCar_user');
    }
  }, [currentUser]);

  /* ---------------- Véhicules ---------------- */

  const addCar = (newCar) => {
    setCars((prev) => [normalizeCar(newCar), ...prev]);
  };

  const toggleCarAvailability = (carId) => {
    setCars((prev) =>
      prev.map((car) =>
        car.id === carId ? { ...car, available: !car.available } : car
      )
    );
  };

  const updateCarPrice = (carId, newPrice) => {
    setCars((prev) =>
      prev.map((car) =>
        car.id === carId ? { ...car, pricePerDay: Number(newPrice) } : car
      )
    );
  };

  const updateCarQuantity = (carId, newQuantity) => {
    const quantity = Math.max(0, Math.floor(Number(newQuantity) || 0));
    setCars((prev) =>
      prev.map((car) => (car.id === carId ? { ...car, quantity } : car))
    );
  };

  const deleteCar = (carId) => {
    setCars((prev) => prev.filter((car) => car.id !== carId));
  };

  const resetDefaultFleet = () => {
    setCars(INITIAL_CARS_FLEET.map(normalizeCar));
  };

  /* ---------------- Réservations ---------------- */

  const addBooking = (booking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  // Suppression définitive d'une réservation
  const cancelBooking = (reference) => {
    setBookings((prev) => prev.filter((b) => b.reference !== reference));
  };

  const updateBookingStatus = (reference, status) => {
    setBookings((prev) =>
      prev.map((b) => (b.reference === reference ? { ...b, status } : b))
    );
  };

  /* ---------------- Agences (comptes partenaires) ---------------- */

  const addAgency = ({ name, city, email, password }) => {
    const cleanEmail = email.trim().toLowerCase();

    if (
      cleanEmail === ADMIN_EMAIL.toLowerCase() ||
      agencies.some((a) => a.email.toLowerCase() === cleanEmail)
    ) {
      return { success: false, message: 'Cet e-mail est déjà utilisé.' };
    }

    // Code agence : AG- + 3 lettres de la ville + 3 chiffres (ex: AG-RAB482)
    const prefix = city
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-zA-Z]/g, '')
      .slice(0, 3)
      .toUpperCase();

    let code;
    do {
      code = `AG-${prefix}${Math.floor(100 + Math.random() * 900)}`;
    } while (agencies.some((a) => a.code === code));

    const agency = {
      id: `ag-${Date.now()}`,
      name: name.trim(),
      city,
      email: cleanEmail,
      code,
      password,
    };

    setAgencies((prev) => [...prev, agency]);
    return { success: true, agency };
  };

  const updateAgencyPassword = (agencyId, password) => {
    setAgencies((prev) =>
      prev.map((a) => (a.id === agencyId ? { ...a, password } : a))
    );
  };

  // Supprime l'agence et tous ses véhicules (l'historique des réservations est conservé)
  const deleteAgency = (agencyId) => {
    setAgencies((prev) => prev.filter((a) => a.id !== agencyId));
    setCars((prev) => prev.filter((car) => car.agencyId !== agencyId));
  };

  /* ---------------- Authentification ---------------- */

  // identifier = e-mail (admin / agence / client) ou code agence
  const login = (identifier, password) => {
    const id = identifier.trim().toLowerCase();

    if (id === ADMIN_EMAIL.toLowerCase()) {
      if (password !== ADMIN_PASSWORD) {
        return { success: false, message: 'Mot de passe incorrect.' };
      }
      setCurrentUser({
        name: 'Administrateur Maroc',
        email: ADMIN_EMAIL,
        role: 'admin',
      });
      return { success: true, role: 'admin' };
    }

    const agency = agencies.find(
      (a) => a.email.toLowerCase() === id || a.code.toLowerCase() === id
    );
    if (agency) {
      if (agency.password !== password) {
        return { success: false, message: 'Mot de passe incorrect.' };
      }
      setCurrentUser({
        name: agency.name,
        email: agency.email,
        role: 'agency',
        agencyId: agency.id,
      });
      return { success: true, role: 'agency' };
    }

    if (identifier.includes('@') && password.length >= 4) {
      setCurrentUser({
        name: identifier.split('@')[0],
        email: identifier.trim(),
        role: 'client',
      });
      return { success: true, role: 'client' };
    }

    return {
      success: false,
      message: 'Identifiants invalides (e-mail ou code agence, mot de passe minimum 4 caractères).',
    };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AppContext.Provider
      value={{
        cars,
        addCar,
        toggleCarAvailability,
        updateCarPrice,
        updateCarQuantity,
        deleteCar,
        resetDefaultFleet,
        bookings,
        addBooking,
        cancelBooking,
        updateBookingStatus,
        agencies,
        addAgency,
        updateAgencyPassword,
        deleteAgency,
        currentUser,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
