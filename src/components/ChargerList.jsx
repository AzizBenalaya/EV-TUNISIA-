import React, { useEffect, useRef } from 'react';
import { MapPin, Zap, ArrowUpRight, PlugZap } from 'lucide-react';
import { getChargerStatus, hasChargerCoordinates } from '../data/chargerUtils.js';
import { COLORS, EASE, panelBase, resultCountStyle, statusDotStyle, statusTextColor } from '../theme.js';

const numberFormat = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
const priceFormat = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 });

export function Price({ value }) {
  return value == null ? <span>Prix non renseigné</span> : <span>{priceFormat.format(value)} TND/kWh</span>;
}

function ChargerCard({ charger, selected, onSelect, selectedCardRef }) {
  const status = getChargerStatus(charger);
  return (
    <button
      ref={selected ? selectedCardRef : null}
      className={`charger-card ${selected ? 'selected' : ''}`}
      onClick={() => onSelect(charger)}
      type="button"
      aria-pressed={selected}
      style={{
        position: 'relative',
        display: 'block',
        width: '100%',
        padding: '14px 12px 14px 15px',
        border: '1px solid transparent',
        borderRadius: 16,
        background: 'transparent',
        color: 'inherit',
        textAlign: 'left',
        transition: `background 0.2s ${EASE}, border-color 0.2s ${EASE}, box-shadow 0.2s ${EASE}`,
      }}
    >
      <span className="charger-card-top" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        <span className={`status-dot ${status.key}`} style={statusDotStyle(status.key)} />
        <span className={`status-text ${status.key}-text`} style={{ fontSize: 8.5, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: statusTextColor(status.key) }}>{status.label}</span>
        <span className="charger-id" style={{ marginLeft: 'auto', color: COLORS.muted2, fontSize: 9.5, fontWeight: 600, letterSpacing: '0.03em' }}>{charger.id}</span>
      </span>
      <span className="charger-title-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, margin: '8px 0 2px' }}>
        <span className="charger-title" style={{ color: COLORS.ink, fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em' }}>{charger.name}</span>
        <ArrowUpRight size={16} className="card-arrow" style={{ flex: 'none', color: COLORS.muted2, opacity: 0.4, transform: 'translateX(-2px)', transition: `transform 0.22s ${EASE}, color 0.22s ${EASE}, opacity 0.22s ${EASE}` }} />
      </span>
      {charger.operator && <span className="charger-operator" style={{ display: 'block', margin: '4px 0 6px 13px', color: COLORS.muted, fontSize: 11.5 }}>{charger.operator}</span>}
      <span className="charger-address" style={{ display: 'flex', alignItems: 'flex-start', gap: 4, margin: '0 0 9px', color: COLORS.muted, fontSize: 12, lineHeight: 1.45 }}>
        <MapPin size={14} style={{ flex: 'none', marginTop: 1, color: '#7f9a86' }} />
        <span>{[charger.city, charger.governorate, charger.address].filter(Boolean).join(', ') || 'Adresse non renseignée'}{!hasChargerCoordinates(charger) && <strong style={{ color: '#9a6a3f', fontWeight: 600 }}> · Emplacement exact non disponible</strong>}</span>
      </span>
      <span className="charger-card-bottom" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px 14px', marginLeft: 12 }}>
        {charger.powerKw != null && (
          <span className="charger-detail" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: COLORS.inkSoft, fontSize: 12, fontWeight: 600 }}>
            <Zap size={14} style={{ color: '#7f9a86' }} />
            {numberFormat.format(charger.powerKw)} kW
          </span>
        )}
        <span className="charger-detail price-detail" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: COLORS.muted, fontSize: 12, fontWeight: 500 }}>
          <span className="price-bullet" style={{ width: 3, height: 3, borderRadius: '50%', background: COLORS.saffron }} />
          <Price value={charger.priceTnd} />
        </span>
      </span>
      {charger.connectors?.length > 0 && (
        <span className="connector-list" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4, margin: '8px 0 0 13px', color: COLORS.muted2, fontSize: 10.5 }}>
          <PlugZap size={13} style={{ color: '#8fa895' }} />
          {charger.connectors.join(' · ')}
        </span>
      )}
    </button>
  );
}

export default function ChargerList({ chargers, selectedId, onSelect }) {
  const selectedCardRef = useRef(null);
  const listRef = useRef(null);
  useEffect(() => {
    const list = listRef.current;
    const selectedCard = selectedCardRef.current;
    if (!list || !selectedCard) return;
    const listBounds = list.getBoundingClientRect();
    const cardBounds = selectedCard.getBoundingClientRect();
    if (cardBounds.top < listBounds.top) {
      list.scrollBy({ top: cardBounds.top - listBounds.top, behavior: 'smooth' });
    } else if (cardBounds.bottom > listBounds.bottom) {
      list.scrollBy({ top: cardBounds.bottom - listBounds.bottom, behavior: 'smooth' });
    }
  }, [selectedId]);

  return (
    <section className="list-panel" aria-label="Liste des bornes" style={{ ...panelBase, overflow: 'hidden' }}>
      <div className="list-heading" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '18px 20px', borderBottom: `1px solid ${COLORS.line}` }}>
        <div>
          <h2 style={{ margin: '0 0 3px', color: COLORS.ink, fontSize: 15, fontWeight: 700 }}>Bornes à proximité</h2>
          <p style={{ margin: 0, color: COLORS.muted2, fontSize: 12 }}>{chargers.length} résultat{chargers.length !== 1 ? 's' : ''} correspondant à votre recherche</p>
        </div>
        <span className="result-count" style={resultCountStyle}>{chargers.length.toString().padStart(2, '0')}</span>
      </div>
      <div className="charger-list" ref={listRef} style={{ maxHeight: 540, padding: 8, overflow: 'auto' }}>
        {chargers.length ? chargers.map((charger) => <ChargerCard key={charger.id} charger={charger} selected={selectedId === charger.id} onSelect={onSelect} selectedCardRef={selectedCardRef} />) : (
          <div className="empty-state" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 280, padding: '32px 24px', textAlign: 'center' }}>
            <span className="empty-icon" style={{ display: 'grid', placeItems: 'center', width: 52, height: 52, marginBottom: 16, borderRadius: '50%', background: '#eef3ea', color: COLORS.teal }}><MapPin size={22} /></span>
            <strong style={{ color: COLORS.ink, fontSize: 15, fontWeight: 700 }}>Aucune borne trouvée</strong>
            <p style={{ maxWidth: 280, margin: '8px 0 0', color: COLORS.muted, fontSize: 12.5, lineHeight: 1.6 }}>Modifiez votre recherche ou effacez les filtres pour afficher plus de résultats.</p>
          </div>
        )}
      </div>
    </section>
  );
}
