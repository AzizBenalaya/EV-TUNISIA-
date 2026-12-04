import React from 'react';
import { Search, SlidersHorizontal, RotateCcw, MapPin } from 'lucide-react';
import { COLORS, EASE, panelBase } from '../theme.js';

const SELECT_ARROW = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='7' viewBox='0 0 10 7'%3E%3Cpath d='M1 1.5 5 5.5l4-1.5' fill='none' stroke='%238a8272' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")";

const selectStyle = {
  width: '100%',
  height: 40,
  padding: '0 32px 0 10px',
  border: `1px solid ${COLORS.lineStrong}`,
  borderRadius: 8,
  backgroundColor: '#fffdf9',
  backgroundImage: SELECT_ARROW,
  backgroundPosition: 'right 10px center',
  backgroundRepeat: 'no-repeat',
  color: COLORS.inkSoft,
  fontSize: 13,
  fontWeight: 500,
  outline: 'none',
  WebkitAppearance: 'none',
  MozAppearance: 'none',
  appearance: 'none',
  cursor: 'pointer',
};

function SelectFilter({ label, value, onChange, options, placeholder }) {
  return (
    <label className="filter-field" style={{ display: 'flex', flexDirection: 'column', gap: 5, color: COLORS.muted, fontSize: 10.5, fontWeight: 700 }}>
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} aria-label={label} style={selectStyle}>
        <option value="">{placeholder}</option>
        {options.map((option) => <option value={option} key={option}>{option}</option>)}
      </select>
    </label>
  );
}

export default function Filters({ filters, setFilters, options, onReset }) {
  const update = (key) => (value) => setFilters((current) => ({ ...current, [key]: value }));
  return (
    <section className="filter-panel" aria-label="Recherche et filtres" style={{ ...panelBase, padding: 24 }}>
      <div className="panel-title-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, marginBottom: 20 }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: 8, margin: 0, color: COLORS.ink, fontSize: 15, fontWeight: 700 }}>
          <SlidersHorizontal size={17} style={{ color: COLORS.teal }} /> Recherche & filtres
        </h2>
        <button
          className="text-button"
          type="button"
          onClick={onReset}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            padding: '6px 10px',
            border: 0,
            borderRadius: 8,
            background: 'transparent',
            color: COLORS.muted,
            fontSize: 11,
            fontWeight: 600,
            transition: `background 0.2s ${EASE}, color 0.2s ${EASE}`,
          }}
        >
          <RotateCcw size={14} /> Tout effacer
        </button>
      </div>
      <label
        className="search-field"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          height: 44,
          padding: '0 12px',
          border: `1px solid ${COLORS.lineStrong}`,
          borderRadius: 10,
          background: '#fffdf9',
          color: COLORS.muted2,
          transition: `border-color 0.2s ${EASE}, box-shadow 0.2s ${EASE}`,
        }}
      >
        <Search size={17} />
        <input
          value={filters.query}
          onChange={(event) => update('query')(event.target.value)}
          placeholder="Borne, opérateur, ville, adresse…"
          aria-label="Rechercher une borne"
          style={{ width: '100%', minWidth: 0, border: 0, outline: 0, background: 'transparent', color: COLORS.ink, fontSize: 14 }}
        />
        {filters.query && (
          <button type="button" aria-label="Effacer la recherche" onClick={() => update('query')('')} style={{ flex: 'none', padding: '0 2px', border: 0, background: 'none', color: COLORS.muted2, fontSize: 19, lineHeight: 1 }}>
            ×
          </button>
        )}
      </label>
      <div className="filters-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 16 }}>
        <SelectFilter label="Ville" value={filters.city} onChange={update('city')} options={options.cities} placeholder="Toutes les villes" />
        <SelectFilter label="Gouvernorat" value={filters.governorate} onChange={update('governorate')} options={options.governorates} placeholder="Tous les gouvernorats" />
        <SelectFilter label="Disponibilité" value={filters.status} onChange={update('status')} options={['Disponible', 'Indisponible', 'Statut non renseigné']} placeholder="Tous les statuts" />
        <SelectFilter label="Opérateur" value={filters.operator} onChange={update('operator')} options={options.operators} placeholder="Tous les opérateurs" />
        <SelectFilter label="Puissance" value={filters.power} onChange={update('power')} options={['22 kW', '50 kW', '60 kW et plus']} placeholder="Toutes puissances" />
        <SelectFilter label="Prix du kWh" value={filters.price} onChange={update('price')} options={['Prix renseigné', 'Prix non renseigné', '≤ 0,800 TND', '> 0,800 TND']} placeholder="Tous les prix" />
      </div>
      <p className="filter-hint" style={{ display: 'flex', alignItems: 'center', gap: 5, margin: '14px 0 0', color: COLORS.muted2, fontSize: 11, lineHeight: 1.45 }}>
        <MapPin size={13} style={{ flex: 'none', color: COLORS.teal }} /> Les filtres s’appliquent à la liste, à la carte et aux statistiques.
      </p>
    </section>
  );
}
