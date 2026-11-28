import React, { useState } from 'react';
import { ArrowRight, BatteryCharging, CircleAlert, Compass, LocateFixed, MapPin, Route, Zap } from 'lucide-react';
import { getChargerStatus, hasChargerCoordinates } from '../data/chargerUtils.js';

const GEOCODING_URL = 'https://nominatim.openstreetmap.org/search';
const ROUTING_URL = 'https://router.project-osrm.org/route/v1/driving';
const ROUTE_CORRIDOR_KM = 25;
const GEOCODING_INTERVAL_MS = 1100;
let lastGeocodingRequest = 0;

const distanceFormat = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
const decimalFormat = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
const priceFormat = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 });

function haversineDistance(a, b) {
  const radians = (degrees) => (degrees * Math.PI) / 180;
  const latitudeDelta = radians(b.lat - a.lat);
  const longitudeDelta = radians(b.lng - a.lng);
  const arc = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(radians(a.lat)) * Math.cos(radians(b.lat)) * Math.sin(longitudeDelta / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(arc), Math.sqrt(1 - arc));
}

function distanceToSegment(point, start, end) {
  const meanLatitude = ((start.lat + end.lat) / 2) * (Math.PI / 180);
  const longitudeScale = Math.cos(meanLatitude);
  const endX = (end.lng - start.lng) * longitudeScale;
  const endY = end.lat - start.lat;
  const pointX = (point.lng - start.lng) * longitudeScale;
  const pointY = point.lat - start.lat;
  const squaredLength = endX ** 2 + endY ** 2;
  const progress = squaredLength ? Math.max(0, Math.min(1, (pointX * endX + pointY * endY) / squaredLength)) : 0;
  const nearest = {
    lat: start.lat + progress * (end.lat - start.lat),
    lng: start.lng + progress * (end.lng - start.lng),
  };
  return { distanceKm: haversineDistance(point, nearest), progress };
}

function getRouteStations(chargers, coordinates) {
  if (!coordinates || coordinates.length < 2) return [];
  return chargers
    .filter(hasChargerCoordinates)
    .map((charger) => {
      const point = { lat: charger.lat, lng: charger.lng };
      let closest = { distanceKm: Infinity, segmentIndex: 0, progress: 0 };
      for (let index = 0; index < coordinates.length - 1; index += 1) {
        const segment = distanceToSegment(
          point,
          { lat: coordinates[index][1], lng: coordinates[index][0] },
          { lat: coordinates[index + 1][1], lng: coordinates[index + 1][0] },
        );
        if (segment.distanceKm < closest.distanceKm) {
          closest = { ...segment, segmentIndex: index };
        }
      }
      return { charger, distanceKm: closest.distanceKm, progress: closest.segmentIndex + closest.progress };
    })
    .filter((station) => station.distanceKm <= ROUTE_CORRIDOR_KM)
    .sort((a, b) => a.progress - b.progress);
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timeout);
  }
}

async function geocodeAddress(address) {
  const wait = Math.max(0, GEOCODING_INTERVAL_MS - (Date.now() - lastGeocodingRequest));
  if (wait) await new Promise((resolve) => window.setTimeout(resolve, wait));
  const params = new URLSearchParams({ q: address, format: 'jsonv2', limit: '1', countrycodes: 'tn' });
  lastGeocodingRequest = Date.now();
  const response = await fetchWithTimeout(`${GEOCODING_URL}?${params}`, { headers: { 'Accept-Language': 'fr' } });
  if (!response.ok) throw new Error('Le service OpenStreetMap ne répond pas.');
  const results = await response.json();
  const location = results[0];
  if (!location) throw new Error(`Lieu introuvable en Tunisie : « ${address} ».`);
  const point = { lat: Number(location.lat), lng: Number(location.lon) };
  if (!Number.isFinite(point.lat) || !Number.isFinite(point.lng)) {
    throw new Error('Le service de recherche a renvoyé des coordonnées invalides.');
  }
  return point;
}

async function getDrivingRoute(start, destination) {
  const coordinates = `${start.lng},${start.lat};${destination.lng},${destination.lat}`;
  const response = await fetchWithTimeout(
    `${ROUTING_URL}/${coordinates}?overview=full&geometries=geojson&steps=false`,
  );
  if (!response.ok) throw new Error('Le service de calcul routier ne répond pas.');
  const result = await response.json();
  if (result.code !== 'Ok' || !result.routes?.[0]) {
    throw new Error('Aucun itinéraire routier n’a été trouvé pour ces lieux.');
  }
  const route = result.routes[0];
  if (!Number.isFinite(route.distance) || !Array.isArray(route.geometry?.coordinates) || route.geometry.coordinates.length < 2) {
    throw new Error('Le service de calcul routier a renvoyé un itinéraire invalide.');
  }
  return {
    distanceKm: route.distance / 1000,
    coordinates: route.geometry.coordinates,
  };
}

function StationCard({ charger, distanceKm, onSelect }) {
  const status = getChargerStatus(charger);
  const location = [charger.city, charger.governorate, charger.address].filter(Boolean).join(', ');

  return (
    <button className="planner-station" type="button" onClick={() => onSelect(charger)}>
      <span className="planner-station-mark"><Zap size={14} /></span>
      <span className="planner-station-name">
        <strong>{charger.name}</strong>
        <small>{location || 'Emplacement non renseigné'} · à {decimalFormat.format(distanceKm)} km du tracé</small>
        <small className={`planner-station-status ${status.key}`}>{status.label}</small>
      </span>
      <span className="planner-station-price">
        {charger.powerKw == null ? 'Puissance non renseignée' : `${charger.powerKw} kW`}
        <small>{charger.priceTnd == null ? 'Tarif non renseigné' : `${priceFormat.format(charger.priceTnd)} TND/kWh`}</small>
      </span>
      <ArrowRight className="planner-station-arrow" size={15} />
    </button>
  );
}

export default function TripPlanner({ chargers, onSelectCharger, onRouteCalculated }) {
  const [startLocation, setStartLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [startCoordinates, setStartCoordinates] = useState(null);
  const [chargePercent, setChargePercent] = useState('80');
  const [batteryCapacity, setBatteryCapacity] = useState('60');
  const [consumption, setConsumption] = useState('18');
  const [reservePercent, setReservePercent] = useState('10');
  const [manualDistance, setManualDistance] = useState('');
  const [plan, setPlan] = useState(null);
  const [busy, setBusy] = useState(false);
  const [locationBusy, setLocationBusy] = useState(false);
  const [formError, setFormError] = useState('');
  const [serviceNotice, setServiceNotice] = useState('');

  const invalidatePlan = (callback) => (event) => {
    callback(event.target.value);
    setPlan(null);
    setFormError('');
    setServiceNotice('');
    onRouteCalculated(null);
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setFormError('La géolocalisation n’est pas prise en charge par ce navigateur.');
      return;
    }
    setLocationBusy(true);
    setFormError('');
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      const point = { lat: coords.latitude, lng: coords.longitude };
      setStartCoordinates(point);
      setStartLocation(`Ma position (${point.lat.toFixed(4)}, ${point.lng.toFixed(4)})`);
      setPlan(null);
      onRouteCalculated(null);
      setLocationBusy(false);
    }, () => {
      setFormError('Position inaccessible. Vérifiez les autorisations de localisation de votre navigateur.');
      setLocationBusy(false);
    }, { enableHighAccuracy: true, timeout: 10000 });
  };

  const submitPlan = async (event) => {
    event.preventDefault();
    setFormError('');
    setServiceNotice('');
    setPlan(null);
    onRouteCalculated(null);

    const percentage = Number(chargePercent);
    const capacity = batteryCapacity === '' ? null : Number(batteryCapacity);
    const consumptionRate = Number(consumption);
    const reserve = Number(reservePercent);
    const manualKm = manualDistance === '' ? null : Number(manualDistance);
    if (!startLocation.trim() || !destination.trim()) {
      setFormError('Renseignez le départ et la destination.');
      return;
    }
    if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
      setFormError('Le niveau de batterie doit être compris entre 0 et 100 %.');
      return;
    }
    if (capacity != null && (!Number.isFinite(capacity) || capacity <= 0 || capacity > 300)) {
      setFormError('La capacité doit être comprise entre 0 et 300 kWh.');
      return;
    }
    if (!Number.isFinite(consumptionRate) || consumptionRate <= 0 || consumptionRate > 100) {
      setFormError('La consommation doit être comprise entre 0 et 100 kWh/100 km.');
      return;
    }
    if (!Number.isFinite(reserve) || reserve < 0 || reserve > 50) {
      setFormError('La réserve de sécurité doit être comprise entre 0 et 50 %.');
      return;
    }
    if (manualKm != null && (!Number.isFinite(manualKm) || manualKm <= 0 || manualKm > 5000)) {
      setFormError('La distance manuelle doit être comprise entre 0 et 5 000 km.');
      return;
    }

    setBusy(true);
    let route = null;
    let routeFailure = '';
    try {
      const start = startCoordinates || await geocodeAddress(startLocation.trim());
      const end = await geocodeAddress(destination.trim());
      route = await getDrivingRoute(start, end);
    } catch (error) {
      routeFailure = error.name === 'AbortError'
        ? 'Le calcul automatique a dépassé le délai prévu.'
        : error instanceof TypeError || error instanceof SyntaxError
          ? 'Les services de recherche de lieu ou de calcul routier sont indisponibles.'
        : error.message || 'Le calcul automatique du trajet est indisponible.';
    }

    let distanceKm;
    let routeCoordinates = [];
    if (route) {
      distanceKm = route.distanceKm;
      routeCoordinates = route.coordinates;
    } else if (manualKm != null) {
      distanceKm = manualKm;
      setServiceNotice(`${routeFailure} Estimation calculée à partir de la distance manuelle ; aucun tracé routier ne permet de repérer les bornes.`);
    } else {
      setBusy(false);
      setFormError(`${routeFailure} Saisissez une distance manuelle pour obtenir une estimation.`);
      return;
    }

    const tripEnergy = (distanceKm * consumptionRate) / 100;
    const batteryEnergy = capacity == null ? null : (capacity * percentage) / 100;
    const reserveEnergy = capacity == null ? null : (capacity * reserve) / 100;
    const usableEnergy = batteryEnergy == null ? null : Math.max(0, batteryEnergy - reserveEnergy);
    const sufficient = usableEnergy == null ? null : tripEnergy <= usableEnergy;
    const arrivalEnergy = batteryEnergy == null ? null : batteryEnergy - tripEnergy;
    const routeStations = routeCoordinates.length ? getRouteStations(chargers, routeCoordinates) : [];
    const suggestedStations = sufficient === false ? routeStations : [];

    const result = {
      start: startLocation.trim(),
      destination: destination.trim(),
      distanceKm,
      tripEnergy,
      batteryEnergy,
      reserveEnergy,
      usableEnergy,
      sufficient,
      arrivalEnergy,
      arrivalPercent: capacity != null && arrivalEnergy != null && arrivalEnergy >= 0
        ? (arrivalEnergy / capacity) * 100
        : null,
      routeStations,
      suggestedStations,
      hasRoute: Boolean(route),
      capacity,
      percentage,
      reserve,
      consumptionRate,
    };
    setPlan(result);
    onRouteCalculated(route
      ? { coordinates: routeCoordinates, chargerIds: suggestedStations.map(({ charger }) => charger.id) }
      : null);
    setBusy(false);
  };

  return (
    <section className="planner-section" id="planifier" aria-labelledby="planner-title">
      <div className="planner-intro">
        <div className="planner-heading">
          <span className="section-kicker">ÉNERGIE & AUTONOMIE</span>
          <h2 id="planner-title">Votre batterie peut-elle vous y mener ?</h2>
        </div>
        <p>Estimez l’énergie nécessaire jusqu’à destination et repérez les bornes fournies près du trajet si une recharge semble utile.</p>
        <div className="planner-note"><Compass size={16} /><span>Estimation · sans garantie d’autonomie</span></div>
      </div>

      <div className="planner-workspace">
        <form className="planner-form" onSubmit={submitPlan}>
          <div className="planner-form-heading"><span className="planner-step">01</span><div><h3>Votre trajet et votre véhicule</h3><p>Les champs de véhicule restent modifiables.</p></div></div>
          <div className="planner-location-fields">
            <label className="planner-field">
              <span>Départ</span>
              <input value={startLocation} onChange={(event) => { setStartLocation(event.target.value); setStartCoordinates(null); setPlan(null); setFormError(''); setServiceNotice(''); onRouteCalculated(null); }} placeholder="Ville ou adresse en Tunisie" required />
            </label>
            <button className="planner-location-button" type="button" onClick={useCurrentLocation} disabled={locationBusy || busy}>
              <LocateFixed size={15} />{locationBusy ? 'Localisation…' : 'Utiliser ma position'}
            </button>
            <label className="planner-field">
              <span>Destination</span>
              <input value={destination} onChange={invalidatePlan(setDestination)} placeholder="Ville ou adresse en Tunisie" required />
            </label>
          </div>
          <div className="planner-options">
            <label className="planner-field">
              <span>Charge actuelle <small>exemple modifiable</small></span>
              <div className="planner-number-input"><input type="number" min="0" max="100" step="1" inputMode="numeric" value={chargePercent} onChange={invalidatePlan(setChargePercent)} required /><span>%</span></div>
            </label>
            <label className="planner-field">
              <span>Capacité de batterie <small>exemple modifiable · facultatif</small></span>
              <div className="planner-number-input"><input type="number" min="1" max="300" step="0.5" inputMode="decimal" value={batteryCapacity} onChange={invalidatePlan(setBatteryCapacity)} placeholder="Ex. 60" /><span>kWh</span></div>
            </label>
            <label className="planner-field">
              <span>Consommation moyenne <small>exemple modifiable</small></span>
              <div className="planner-number-input"><input type="number" min="1" max="100" step="0.5" inputMode="decimal" value={consumption} onChange={invalidatePlan(setConsumption)} required /><span>kWh/100 km</span></div>
            </label>
            <label className="planner-field">
              <span>Réserve de sécurité</span>
              <div className="planner-number-input"><input type="number" min="0" max="50" step="1" inputMode="numeric" value={reservePercent} onChange={invalidatePlan(setReservePercent)} required /><span>% batterie</span></div>
            </label>
          </div>
          <label className="planner-field planner-manual-distance">
            <span>Distance manuelle <small>facultative · utilisée si le service de trajet échoue</small></span>
            <div className="planner-number-input"><input type="number" min="1" max="5000" step="1" inputMode="numeric" value={manualDistance} onChange={invalidatePlan(setManualDistance)} placeholder="Ex. 145" /><span>km</span></div>
          </label>
          {formError && <p className="planner-error" role="alert"><CircleAlert size={15} />{formError}</p>}
          <button className="planner-submit" type="submit" disabled={busy}>
            <Route size={16} />{busy ? 'Calcul du trajet…' : 'Calculer mon autonomie'}<ArrowRight size={15} />
          </button>
          <p className="planner-form-disclaimer">Exemples modifiables : charge 80 %, batterie 60 kWh, consommation 18 kWh/100 km. Les lieux sont transmis à OpenStreetMap et OSRM pour le géocodage et le trajet ; vous pouvez utiliser une distance manuelle si ces services sont indisponibles.</p>
        </form>

        <div className="planner-results" aria-live="polite">
          {!plan ? (
            <div className="planner-empty">
              <span className="planner-empty-icon"><BatteryCharging size={23} /></span>
              <strong>Votre estimation apparaîtra ici</strong>
              <p>Entrez un départ, une destination et les informations de votre véhicule. La capacité de batterie est nécessaire pour comparer l’énergie disponible.</p>
              <span className="planner-empty-route"><i /> Un calcul indicatif, pas une promesse d’autonomie <i /></span>
            </div>
          ) : (
            <div className="planner-result-content">
              <div className="planner-result-title">
                <div><span className="section-kicker">{plan.hasRoute ? 'ITINÉRAIRE ROUTIER ESTIMÉ' : 'DISTANCE SAISIE MANUELLEMENT'}</span><h3>{plan.start} <ArrowRight size={16} /> {plan.destination}</h3></div>
                <span className="planner-demo-pill">{plan.hasRoute ? 'OSRM' : 'MANUEL'}</span>
              </div>
              {serviceNotice && <p className="planner-service-notice" role="status">{serviceNotice}</p>}
              <div className="planner-metrics">
                <div><span>Distance de conduite estimée</span><strong>{distanceFormat.format(plan.distanceKm)} <small>km</small></strong></div>
                <div><span>Énergie nécessaire estimée</span><strong>{decimalFormat.format(plan.tripEnergy)} <small>kWh</small></strong></div>
                <div><span>Énergie dans la batterie au départ</span><strong>{plan.batteryEnergy == null ? 'Inconnue' : `${decimalFormat.format(plan.batteryEnergy)} kWh`}</strong><small>{plan.batteryEnergy == null ? 'renseignez sa capacité pour comparer' : `${plan.percentage} % de ${plan.capacity} kWh`}</small></div>
                <div><span>Disponible après réserve</span><strong>{plan.usableEnergy == null ? 'Inconnue' : `${decimalFormat.format(plan.usableEnergy)} kWh`}</strong><small>{plan.reserveEnergy == null ? 'capacité non renseignée' : `réserve : ${decimalFormat.format(plan.reserveEnergy)} kWh`}</small></div>
              </div>
              <div className={`planner-verdict ${plan.sufficient === true ? 'enough' : plan.sufficient === false ? 'not-enough' : 'unknown'}`} role="status">
                <strong>{plan.sufficient === true ? 'Charge probablement suffisante' : plan.sufficient === false ? 'Recharge conseillée avant l’arrivée' : 'Comparaison impossible sans capacité de batterie'}</strong>
                <p>{plan.arrivalEnergy == null ? 'La distance et l’énergie nécessaire sont estimées, mais la capacité est inconnue.' : plan.arrivalEnergy >= 0 ? `Énergie estimée à l’arrivée : ${decimalFormat.format(plan.arrivalEnergy)} kWh${plan.arrivalPercent == null ? '' : ` (${decimalFormat.format(plan.arrivalPercent)} %)`}. ${plan.sufficient ? 'La réserve configurée reste prise en compte.' : `La réserve de ${plan.reserve} % ne serait pas respectée.`}` : `Déficit estimé : ${decimalFormat.format(Math.abs(plan.arrivalEnergy))} kWh ; une recharge est nécessaire avant la destination.`}</p>
              </div>

              {plan.sufficient === false && (
                <>
                  <div className="planner-stations-heading"><span><MapPin size={15} /> Bornes du réseau proches de l’itinéraire</span><small>{plan.suggestedStations.length} suggérée{plan.suggestedStations.length !== 1 ? 's' : ''}</small></div>
                  {plan.suggestedStations.length ? (
                    <div className="planner-station-list">
                      {plan.suggestedStations.map(({ charger, distanceKm }) => (
                        <StationCard key={charger.id} charger={charger} distanceKm={distanceKm} onSelect={onSelectCharger} />
                      ))}
                    </div>
                  ) : (
                    <p className="planner-no-stations"><CircleAlert size={15} />{plan.hasRoute ? `Aucune des 16 bornes fournies ne se trouve à moins de ${ROUTE_CORRIDOR_KM} km de cet itinéraire.` : 'Aucune borne ne peut être rapprochée d’une distance manuelle sans tracé routier.'}</p>
                  )}
                  {plan.suggestedStations.length > 0 && <p className="planner-station-disclaimer">Le statut provient des données de démonstration et n’est pas actualisé en temps réel.</p>}
                </>
              )}
              <p className="planner-result-disclaimer"><BatteryCharging size={14} /> Estimation fondée sur la consommation saisie et, si disponible, la distance routière OSRM. La consommation réelle varie selon le véhicule, la vitesse, les routes, le relief, la météo, la charge et la climatisation/chauffage. Les bornes répertoriées n’indiquent pas une disponibilité en temps réel.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
