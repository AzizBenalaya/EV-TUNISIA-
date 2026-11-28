import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Search } from 'lucide-react';
import { getChargerStatus, hasChargerCoordinates } from '../data/chargerUtils.js';
import 'leaflet/dist/leaflet.css';

const TUNISIA_CENTER = [34, 9.5];

function MapController({ selectedCharger, markers }) {
  const map = useMap();

  useEffect(() => {
    if (!selectedCharger || !hasChargerCoordinates(selectedCharger)) {
      markers.current.forEach((marker) => marker.closePopup());
      return;
    }
    const marker = markers.current.get(selectedCharger.id);
    const target = L.latLng(selectedCharger.lat, selectedCharger.lng);
    if (map.getCenter().equals(target)) {
      map.setZoom(Math.max(map.getZoom(), 12));
      window.setTimeout(() => marker?.openPopup(), 0);
      return;
    }
    map.flyTo(target, Math.max(map.getZoom(), 12), { duration: 0.4 });
    if (marker) {
      map.once('moveend', () => marker.openPopup());
    }
  }, [map, markers, selectedCharger]);

  return null;
}

function RouteViewport({ coordinates }) {
  const map = useMap();

  useEffect(() => {
    if (coordinates.length < 2) return;
    const bounds = L.latLngBounds(coordinates.map(([lng, lat]) => [lat, lng]));
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 8, animate: true });
  }, [coordinates, map]);

  return null;
}

function ChargerPopup({ charger }) {
  const status = getChargerStatus(charger);

  return (
    <div className="map-popup">
      <span className={`detail-status status-${status.key}`}>
        <span className={`status-dot ${status.key}`} />
        {status.label}
      </span>
      <h2>{charger.name}</h2>
      {charger.operator && <p className="map-popup-operator">{charger.operator}</p>}
      {(charger.city || charger.governorate || charger.address) && (
        <p className="map-popup-address">
          {[charger.address, [charger.city, charger.governorate].filter(Boolean).join(', ')].filter(Boolean).join(' · ')}
        </p>
      )}
      {!hasChargerCoordinates(charger) && <p className="map-popup-missing-location">Emplacement exact non disponible</p>}
      <dl>
        {charger.powerKw != null && <div><dt>Puissance</dt><dd>{charger.powerKw} kW</dd></div>}
        <div><dt>Prix</dt><dd>{charger.priceTnd == null ? 'Non renseigné' : `${charger.priceTnd} TND/kWh`}</dd></div>
        <div><dt>Connecteurs</dt><dd>{charger.connectors?.length ? charger.connectors.join(', ') : 'Non renseignés'}</dd></div>
      </dl>
    </div>
  );
}

function ChargerMarker({ charger, suggested, markers, onSelect }) {
  const status = getChargerStatus(charger);
  const icon = useMemo(() => L.divIcon({
    className: `charger-marker-shell${suggested ? ' charger-marker-suggested' : ''}`,
    html: `<span class="charger-marker pin-${status.key}"><span></span></span>`,
    iconSize: [28, 36],
    iconAnchor: [14, 34],
    popupAnchor: [0, -31],
  }), [status.key, suggested]);

  return (
    <Marker
      ref={(marker) => {
        if (marker) markers.current.set(charger.id, marker);
        else markers.current.delete(charger.id);
      }}
      position={[charger.lat, charger.lng]}
      icon={icon}
      title={`${charger.name} — ${status.label}`}
      alt={`${charger.name} — ${status.label}`}
      eventHandlers={{ click: () => onSelect(charger) }}
    >
      <Popup><ChargerPopup charger={charger} /></Popup>
    </Marker>
  );
}

export default function ChargerMap({ chargers, selectedCharger, onSelect, routeGeometry = [], suggestedChargerIds = [] }) {
  const markers = useRef(new Map());
  const [mapQuery, setMapQuery] = useState('');
  const [searchError, setSearchError] = useState('');
  const mappedChargers = chargers.filter(hasChargerCoordinates);
  const chargersWithoutLocation = chargers.length - mappedChargers.length;
  const suggestedIds = new Set(suggestedChargerIds);
  const searchCharger = (event) => {
    event.preventDefault();
    const query = mapQuery.trim().toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (!query) return;
    const match = chargers.find((charger) => [charger.name, charger.operator, charger.city, charger.governorate, charger.address]
      .join(' ')
      .toLocaleLowerCase('fr')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .includes(query));
    if (!match) {
      setSearchError('Aucune borne correspondante parmi les résultats filtrés.');
      return;
    }
    setSearchError('');
    onSelect(match);
    if (!hasChargerCoordinates(match)) {
      setSearchError(`${match.name} : emplacement exact non disponible.`);
    }
  };

  return (
    <section className="map-panel" aria-label="Carte interactive des bornes">
      <div className="map-panel-heading">
        <div><h2>Carte de Tunisie</h2><p>{mappedChargers.length} borne{mappedChargers.length !== 1 ? 's' : ''} avec coordonnées précises</p></div>
        <span className="result-count">{chargers.length.toString().padStart(2, '0')}</span>
      </div>
      <form className="map-toolbar" onSubmit={searchCharger}>
        <label className="map-search">
          <Search size={15} />
          <input value={mapQuery} onChange={(event) => { setMapQuery(event.target.value); setSearchError(''); }} placeholder="Rechercher une borne ou une ville…" aria-label="Rechercher une borne sur la carte" />
        </label>
        <button type="submit" disabled={!mapQuery.trim() || chargers.length === 0}>Centrer</button>
      </form>
      {searchError && <p className="map-search-error" role="status">{searchError}</p>}
      <div className="map-canvas-wrap">
        <MapContainer
          center={TUNISIA_CENTER}
          zoom={6}
          minZoom={5}
          maxZoom={17}
          scrollWheelZoom
          className="map-canvas"
          aria-label="Carte OpenStreetMap des bornes de recharge en Tunisie"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapController selectedCharger={selectedCharger} markers={markers} />
          <RouteViewport coordinates={routeGeometry} />
          {routeGeometry.length > 1 && <Polyline positions={routeGeometry.map(([lng, lat]) => [lat, lng])} pathOptions={{ color: '#bd6245', weight: 4, opacity: 0.8 }} />}
          {mappedChargers.map((charger) => (
            <ChargerMarker
              key={charger.id}
              charger={charger}
              suggested={suggestedIds.has(charger.id)}
              markers={markers}
              onSelect={onSelect}
            />
          ))}
        </MapContainer>
        <div className="map-legend" aria-label="Légende des statuts">
          <span><i className="legend-dot green" />Disponible</span>
          <span><i className="legend-dot red" />Indisponible</span>
          <span><i className="legend-dot gray" />Statut non renseigné</span>
          {routeGeometry.length > 1 && <span><i className="legend-route" />Itinéraire</span>}
        </div>
        {chargersWithoutLocation > 0 && (
          <p className="map-location-note" role="status">
            {chargersWithoutLocation} borne{chargersWithoutLocation !== 1 ? 's' : ''} sans coordonnées précises — aucun marqueur placé.
          </p>
        )}
      </div>
    </section>
  );
}
