import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_CARS_FLEET } from '../data/carsData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [cars, setCars] = useState(() => {
    const savedCars = localStorage.getItem('AtlasCar_fleet');
    return savedCars ? JSON.parse(savedCars) : INITIAL_CARS_FLEET;
  });

  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem('AtlasCar_bookings');
    return savedBookings ? JSON.parse(savedBookings) : [];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('AtlasCar_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem('AtlasCar_fleet', JSON.stringify(cars));
  }, [cars]);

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

  
  const addCar = (newCar) => {
    setCars((prev) => [newCar, ...prev]);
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

  const deleteCar = (carId) => {
    setCars((prev) => prev.filter((car) => car.id !== carId));
  };

  const resetDefaultFleet = () => {
    setCars(INITIAL_CARS_FLEET);
  };

  const addBooking = (booking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const cancelBooking = (reference) => {
    setBookings((prev) => prev.filter((b) => b.reference !== reference));
  };

  const updateBookingStatus = (reference, status) => {
    setBookings((prev) =>
      prev.map((b) => (b.reference === reference ? { ...b, status } : b))
    );
  };

  
  const login = (email, password) => {
    if (email.toLowerCase() === 'admin@AtlasCar.ma' && password === 'admin123') {
      const adminUser = {
        name: 'Administrateur Maroc',
        email: 'admin@AtlasCar.ma',
        role: 'admin',
      };
      setCurrentUser(adminUser);
      return { success: true, role: 'admin' };
    }

    if (email && password.length >= 4) {
      const clientUser = {
        name: email.split('@')[0],
        email,
        role: 'client',
      };
      setCurrentUser(clientUser);
      return { success: true, role: 'client' };
    }

    return {
      success: false,
      message: 'Identifiants invalides (Mot de passe minimum 4 caractères).',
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
        deleteCar,
        resetDefaultFleet,
        bookings,
        addBooking,
        cancelBooking,
        updateBookingStatus,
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
