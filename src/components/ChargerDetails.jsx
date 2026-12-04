import React from 'react';
import { MapPin, Zap, PlugZap, X, Navigation, Building2 } from 'lucide-react';
import { Price } from './ChargerList.jsx';
import { getChargerStatus, hasChargerCoordinates } from '../data/chargerUtils.js';
import { COLORS, FONTS, EASE, panelBase, statusBadgeStyle, statusDotStyle } from '../theme.js';

const numberFormat = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });

export default function ChargerDetails({ charger, onClose, onShowOnMap }) {
  if (!charger) return null;
  const status = getChargerStatus(charger);
  return (
    <aside
      className="details-panel"
      aria-label={`Détails de ${charger.name}`}
      style={{
        ...panelBase,
        padding: 24,
        borderTop: '3px solid #e8d3b8',
        animation: `rise 0.34s ${EASE} both`,
      }}
    >
      <div className="details-top" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 10 }}>
        <span className="eyebrow" style={{ color: COLORS.muted2, fontSize: 9, fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase' }}>DÉTAILS DE LA BORNE</span>
        <button
          className="icon-button"
          onClick={onClose}
          type="button"
          aria-label="Fermer les détails"
          style={{
            display: 'grid',
            placeItems: 'center',
            width: 30,
            height: 30,
            border: `1px solid ${COLORS.line}`,
            borderRadius: 8,
            background: COLORS.surface,
            color: COLORS.muted,
            transition: `background 0.2s ${EASE}, color 0.2s ${EASE}, border-color 0.2s ${EASE}`,
          }}
        >
          <X size={17} />
        </button>
      </div>
      <span className={`detail-status status-${status.key}`} style={statusBadgeStyle(status.key)}>
        <span className={`status-dot ${status.key}`} style={statusDotStyle(status.key)} />
        {status.label}
      </span>
      <h2 style={{ margin: '11px 0 3px', color: COLORS.ink, fontFamily: FONTS.display, fontSize: 24, fontWeight: 600, lineHeight: 1.12, letterSpacing: '-0.01em' }}>{charger.name}</h2>
      {charger.operator && (
        <p className="detail-operator" style={{ display: 'flex', alignItems: 'center', gap: 5, margin: '0 0 14px', color: COLORS.muted, fontSize: 12 }}>
          <Building2 size={15} style={{ color: '#8aa393' }} />
          {charger.operator}
        </p>
      )}
      <div className="detail-address" style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '12px 0', borderTop: `1px solid ${COLORS.line}`, borderBottom: `1px solid ${COLORS.line}`, color: COLORS.inkSoft, fontSize: 12.5, lineHeight: 1.55 }}>
        <MapPin size={17} style={{ flex: 'none', marginTop: 2, color: COLORS.teal }} />
        <span>
          {charger.address || 'Adresse non renseignée'}
          <small style={{ display: 'block', marginTop: 2, color: COLORS.muted2, fontSize: 11 }}>{[charger.city, charger.governorate].filter(Boolean).join(', ') || 'Ville non renseignée'}</small>
          {!hasChargerCoordinates(charger) && <small style={{ display: 'block', marginTop: 2, color: '#9a6a3f', fontSize: 11 }}>Emplacement exact non disponible</small>}
        </span>
      </div>
      <div className="detail-specs" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, padding: '14px 0' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, padding: '10px 8px', borderRadius: 10, background: COLORS.surfaceSoft }}>
          <Zap size={16} style={{ color: '#8aa393' }} />
          <span style={{ color: COLORS.muted2, fontSize: 8.5, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Puissance</span>
          <strong style={{ color: COLORS.ink, fontSize: 12.5, fontWeight: 700, lineHeight: 1.3 }}>{charger.powerKw == null ? 'Non renseignée' : `${numberFormat.format(charger.powerKw)} kW`}</strong>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, padding: '10px 8px', borderRadius: 10, background: COLORS.surfaceSoft }}>
          <Navigation size={16} style={{ color: '#8aa393' }} />
          <span style={{ color: COLORS.muted2, fontSize: 8.5, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Prix du kWh</span>
          <strong style={{ color: COLORS.ink, fontSize: 12.5, fontWeight: 700, lineHeight: 1.3 }}><Price value={charger.priceTnd} /></strong>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, padding: '10px 8px', borderRadius: 10, background: COLORS.surfaceSoft }}>
          <PlugZap size={16} style={{ color: '#8aa393' }} />
          <span style={{ color: COLORS.muted2, fontSize: 8.5, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Connecteurs</span>
          <strong style={{ color: COLORS.ink, fontSize: 12.5, fontWeight: 700, lineHeight: 1.3 }}>{charger.connectors?.length ? charger.connectors.join(', ') : 'Non renseignés'}</strong>
        </div>
      </div>
      <button
        className="primary-button"
        onClick={() => onShowOnMap(charger)}
        type="button"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          width: '100%',
          minHeight: 44,
          border: 0,
          borderRadius: 999,
          background: COLORS.teal,
          color: '#fff8ee',
          fontSize: 13,
          fontWeight: 700,
          boxShadow: '0 10px 18px -12px rgba(44, 110, 98, 0.9)',
          transition: `background 0.2s ${EASE}, transform 0.2s ${EASE}`,
        }}
      >
        <MapPin size={16} />
        Voir sur la carte
      </button>
      <p className="detail-data-note" style={{ margin: '8px 0 0', color: COLORS.muted2, fontSize: 9.5, lineHeight: 1.5, textAlign: 'center' }}>Données de démonstration fictives · disponibilité non actualisée en temps réel.</p>
    </aside>
  );
}
