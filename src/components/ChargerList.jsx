import React, { useEffect, useRef } from 'react';
import { MapPin, Zap, ArrowUpRight, PlugZap } from 'lucide-react';
import { getChargerStatus, hasChargerCoordinates } from '../data/chargerUtils.js';

const numberFormat = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
const priceFormat = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 });

export function Price({ value }) {
  return value == null ? <span>Prix non renseigné</span> : <span>{priceFormat.format(value)} TND/kWh</span>;
}

function ChargerCard({ charger, selected, onSelect, selectedCardRef }) {
  const status = getChargerStatus(charger);
  return (
    <button ref={selected ? selectedCardRef : null} className={`charger-card ${selected ? 'selected' : ''}`} onClick={() => onSelect(charger)} type="button" aria-pressed={selected}>
      <span className="charger-card-top">
        <span className={`status-dot ${status.key}`} />
        <span className={`status-text ${status.key}-text`}>{status.label}</span>
        <span className="charger-id">{charger.id}</span>
      </span>
      <span className="charger-title-row"><span className="charger-title">{charger.name}</span><ArrowUpRight size={16} className="card-arrow" /></span>
      {charger.operator && <span className="charger-operator">{charger.operator}</span>}
      <span className="charger-address"><MapPin size={14} /><span>{[charger.city, charger.governorate, charger.address].filter(Boolean).join(', ') || 'Adresse non renseignée'}{!hasChargerCoordinates(charger) && <strong> · Emplacement exact non disponible</strong>}</span></span>
      <span className="charger-card-bottom">
        {charger.powerKw != null && <span className="charger-detail"><Zap size={14} />{numberFormat.format(charger.powerKw)} kW</span>}
        <span className="charger-detail price-detail"><span className="price-bullet" /><Price value={charger.priceTnd} /></span>
      </span>
      {charger.connectors?.length > 0 && <span className="connector-list"><PlugZap size={13} />{charger.connectors.join(' · ')}</span>}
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
    <section className="list-panel" aria-label="Liste des bornes">
      <div className="list-heading">
        <div><h2>Bornes à proximité</h2><p>{chargers.length} résultat{chargers.length !== 1 ? 's' : ''} correspondant à votre recherche</p></div>
        <span className="result-count">{chargers.length.toString().padStart(2, '0')}</span>
      </div>
      <div className="charger-list" ref={listRef}>
        {chargers.length ? chargers.map((charger) => <ChargerCard key={charger.id} charger={charger} selected={selectedId === charger.id} onSelect={onSelect} selectedCardRef={selectedCardRef} />) : (
          <div className="empty-state"><span className="empty-icon"><MapPin size={22} /></span><strong>Aucune borne trouvée</strong><p>Modifiez votre recherche ou effacez les filtres pour afficher plus de résultats.</p></div>
        )}
      </div>
    </section>
  );
}
