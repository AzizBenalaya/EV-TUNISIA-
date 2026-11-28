export function getChargerStatus(charger) {
  if (charger.available === true) return { key: 'available', label: 'Disponible' };
  if (charger.available === false) return { key: 'unavailable', label: 'Indisponible' };
  return { key: 'unknown', label: 'Statut non renseigné' };
}

export function hasChargerCoordinates(charger) {
  return Number.isFinite(charger.lat)
    && Number.isFinite(charger.lng)
    && charger.lat >= -90
    && charger.lat <= 90
    && charger.lng >= -180
    && charger.lng <= 180;
}
