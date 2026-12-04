import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Search } from 'lucide-react';
import { getChargerStatus, hasChargerCoordinates } from '../data/chargerUtils.js';
import { COLORS, EASE, SHADOW, panelBase, resultCountStyle, statusBadgeStyle, statusDotStyle } from '../theme.js';
import 'leaflet/dist/leaflet.css';

const TUNISIA_CENTER = [34, 9.5];

const PIN_GRADIENTS = {
  available: 'linear-gradient(160deg, #3f9b6c, #2a7a54)',
  unavailable: 'linear-gradient(160deg, #c96a5c, #a94a3e)',
  unknown: 'linear-gradient(160deg, #8e9389, #6f746c)',
};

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
    <div className="map-popup" style={{ minWidth: 180, maxWidth: 240, color: COLORS.ink }}>
      <span className={`detail-status status-${status.key}`} style={statusBadgeStyle(status.key, { padding: '4px 7px', fontSize: 8.5 })}>
        <span className={`status-dot ${status.key}`} style={statusDotStyle(status.key)} />
        {status.label}
      </span>
      <h2 style={{ margin: '6px 0 3px', color: COLORS.ink, fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em' }}>{charger.name}</h2>
      {charger.operator && <p className="map-popup-operator" style={{ margin: '0 0 6px', color: COLORS.muted, fontSize: 11, lineHeight: 1.4 }}>{charger.operator}</p>}
      {(charger.city || charger.governorate || charger.address) && (
        <p className="map-popup-address" style={{ margin: '0 0 6px', color: COLORS.muted, fontSize: 11, lineHeight: 1.4 }}>
          {[charger.address, [charger.city, charger.governorate].filter(Boolean).join(', ')].filter(Boolean).join(' · ')}
        </p>
      )}
      {!hasChargerCoordinates(charger) && <p className="map-popup-missing-location" style={{ margin: '0 0 6px', color: '#9a6a3f', fontSize: 11, lineHeight: 1.4 }}>Emplacement exact non disponible</p>}
      <dl style={{ display: 'grid', gap: 4, margin: '8px 0 0', paddingTop: 8, borderTop: `1px solid ${COLORS.line}` }}>
        {charger.powerKw != null && (
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 10 }}>
            <dt style={{ color: COLORS.muted2 }}>Puissance</dt>
            <dd style={{ margin: 0, color: COLORS.inkSoft, fontWeight: 500, textAlign: 'right' }}>{charger.powerKw} kW</dd>
          </div>
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 10 }}>
          <dt style={{ color: COLORS.muted2 }}>Prix</dt>
          <dd style={{ margin: 0, color: COLORS.inkSoft, fontWeight: 500, textAlign: 'right' }}>{charger.priceTnd == null ? 'Non renseigné' : `${charger.priceTnd} TND/kWh`}</dd>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 10 }}>
          <dt style={{ color: COLORS.muted2 }}>Connecteurs</dt>
          <dd style={{ margin: 0, color: COLORS.inkSoft, fontWeight: 500, textAlign: 'right' }}>{charger.connectors?.length ? charger.connectors.join(', ') : 'Non renseignés'}</dd>
        </div>
      </dl>
    </div>
  );
}

function ChargerMarker({ charger, suggested, markers, onSelect }) {
  const status = getChargerStatus(charger);
  const icon = useMemo(() => L.divIcon({
    className: `charger-marker-shell${suggested ? ' charger-marker-suggested' : ''}`,
    html:
      `<span class="charger-marker" style="display:grid;place-items:center;width:24px;height:24px;border:2px solid #fffdf8;border-radius:50% 50% 50% 6px;box-shadow:0 5px 12px rgba(20,49,43,0.35);transform:rotate(-45deg);transition:transform 0.2s ${EASE};background:${PIN_GRADIENTS[status.key]}">` +
      `<span style="width:6px;height:6px;border-radius:50%;background:#fffdf8;opacity:0.9"></span></span>`,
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
    <section className="map-panel" aria-label="Carte interactive des bornes" style={{ ...panelBase, overflow: 'hidden' }}>
      <div className="map-panel-heading" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '14px 18px', borderBottom: `1px solid ${COLORS.line}` }}>
        <div>
          <h2 style={{ margin: '0 0 3px', color: COLORS.ink, fontSize: 15, fontWeight: 700 }}>Carte de Tunisie</h2>
          <p style={{ margin: 0, color: COLORS.muted2, fontSize: 11 }}>{mappedChargers.length} borne{mappedChargers.length !== 1 ? 's' : ''} avec coordonnées précises</p>
        </div>
        <span className="result-count" style={resultCountStyle}>{chargers.length.toString().padStart(2, '0')}</span>
      </div>
      <form className="map-toolbar" onSubmit={searchCharger} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderBottom: `1px solid ${COLORS.line}` }}>
        <label className="map-search" style={{ display: 'flex', flex: 1, alignItems: 'center', gap: 6, minWidth: 0, height: 38, padding: '0 10px', border: `1px solid ${COLORS.lineStrong}`, borderRadius: 8, background: '#fffdf9', color: COLORS.muted2 }}>
          <Search size={15} />
          <input value={mapQuery} onChange={(event) => { setMapQuery(event.target.value); setSearchError(''); }} placeholder="Rechercher une borne ou une ville…" aria-label="Rechercher une borne sur la carte" style={{ width: '100%', minWidth: 0, border: 0, outline: 0, background: 'transparent', color: COLORS.ink, fontSize: 13 }} />
        </label>
        <button type="submit" disabled={!mapQuery.trim() || chargers.length === 0} style={{ height: 38, padding: '0 16px', border: 0, borderRadius: 8, background: COLORS.teal, color: '#fff8ee', fontSize: 12, fontWeight: 700, transition: `background 0.2s ${EASE}` }}>Centrer</button>
      </form>
      {searchError && <p className="map-search-error" role="status" style={{ margin: 0, padding: '7px 10px', borderBottom: '1px solid #eed7c6', background: '#fdf3ea', color: '#8b4a2e', fontSize: 11, lineHeight: 1.45 }}>{searchError}</p>}
      <div className="map-canvas-wrap" style={{ position: 'relative', isolation: 'isolate', height: 540, background: '#eef1e4' }}>
        <MapContainer
          center={TUNISIA_CENTER}
          zoom={6}
          minZoom={5}
          maxZoom={17}
          scrollWheelZoom
          className="map-canvas"
          style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%' }}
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
        <div className="map-legend" aria-label="Légende des statuts" style={{ position: 'absolute', zIndex: 1000, top: 10, right: 10, display: 'flex', flexWrap: 'wrap', gap: '6px 10px', maxWidth: 'calc(100% - 20px)', padding: '8px 10px', border: '1px solid rgba(230, 220, 201, 0.9)', borderRadius: 10, background: 'rgba(255, 253, 248, 0.94)', boxShadow: SHADOW.m, color: COLORS.muted, fontSize: 9.5, fontWeight: 600, backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}><i className="legend-dot green" style={{ width: 7, height: 7, borderRadius: '50%', background: COLORS.ok }} />Disponible</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}><i className="legend-dot red" style={{ width: 7, height: 7, borderRadius: '50%', background: COLORS.bad }} />Indisponible</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}><i className="legend-dot gray" style={{ width: 7, height: 7, borderRadius: '50%', background: COLORS.neutral }} />Statut non renseigné</span>
          {routeGeometry.length > 1 && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}><i className="legend-route" style={{ width: 12, height: 2, borderRadius: 2, background: COLORS.clay }} />Itinéraire</span>}
        </div>
        {chargersWithoutLocation > 0 && (
          <p className="map-location-note" role="status" style={{ position: 'absolute', zIndex: 1000, right: 10, bottom: 26, maxWidth: 200, margin: 0, padding: '6px 8px', border: '1px solid #ebd9b8', borderRadius: 8, background: '#fbf3e2', color: '#7a6543', fontSize: 10, lineHeight: 1.45, boxShadow: SHADOW.s }}>
            {chargersWithoutLocation} borne{chargersWithoutLocation !== 1 ? 's' : ''} sans coordonnées précises — aucun marqueur placé.
          </p>
        )}
      </div>
    </section>
  );
}
