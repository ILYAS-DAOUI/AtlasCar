// Statuts d'une réservation :
//  - "Confirmée" : le véhicule est actuellement loué (il consomme une unité du stock)
//  - "Terminée"  : le véhicule a été restitué (l'unité est libérée)
//  - "Annulée"   : réservation annulée (l'unité est libérée, non comptée dans les locations)
export const STATUS_ACTIVE = 'Confirmée';
export const STATUS_DONE = 'Terminée';
export const STATUS_CANCELLED = 'Annulée';

export const getStatus = (booking) => booking.status || STATUS_ACTIVE;
export const isActive = (booking) => getStatus(booking) === STATUS_ACTIVE;
export const isCounted = (booking) => getStatus(booking) !== STATUS_CANCELLED;

// Stats d'un modèle de véhicule : stock total, loués, restants, locations réalisées, chiffre d'affaires
export function carStats(car, bookings) {
  const total = Number(car.quantity ?? 1);
  const mine = bookings.filter((b) => b.carId === car.id);
  const rented = mine.filter(isActive).length;
  const counted = mine.filter(isCounted);

  return {
    total,
    rented,
    remaining: Math.max(total - rented, 0),
    rentals: counted.length,
    revenue: counted.reduce((sum, b) => sum + Number(b.totalPrice || 0), 0),
  };
}

// Stock cumulé d'un ensemble de véhicules (une agence, ou toute la flotte)
export function fleetStats(cars, bookings) {
  return cars.reduce(
    (acc, car) => {
      const s = carStats(car, bookings);
      return {
        models: acc.models + 1,
        units: acc.units + s.total,
        rented: acc.rented + s.rented,
        remaining: acc.remaining + s.remaining,
      };
    },
    { models: 0, units: 0, rented: 0, remaining: 0 }
  );
}

// Historique d'une liste de réservations : locations réalisées (hors annulées) et chiffre d'affaires.
// Calculé sur les réservations elles-mêmes : l'historique reste correct même si un véhicule est supprimé.
export function bookingTotals(bookings) {
  const counted = bookings.filter(isCounted);
  return {
    rentals: counted.length,
    revenue: counted.reduce((sum, b) => sum + Number(b.totalPrice || 0), 0),
  };
}

// Un véhicule est réservable s'il est marqué disponible ET s'il reste au moins une unité
export function isCarBookable(car, bookings) {
  return car.available !== false && carStats(car, bookings).remaining > 0;
}

// Agence propriétaire d'une réservation (via la réservation, sinon via le véhicule)
export function bookingAgencyId(booking, cars) {
  if (booking.agencyId) return booking.agencyId;
  const car = cars.find((c) => c.id === booking.carId);
  return car?.agencyId ?? null;
}
