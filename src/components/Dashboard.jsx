import React from 'react';
import { Activity, Zap, CircleCheck, CircleX, Wallet } from 'lucide-react';
import { COLORS, FONTS, SHADOW, EASE } from '../theme.js';

const numberFormat = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
const priceFormat = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 });

const TONES = {
  'tone-blue': { color: '#5a7a88', background: '#eef3f7' },
  'tone-green': { color: COLORS.ok, background: COLORS.okBg },
  'tone-red': { color: COLORS.bad, background: COLORS.badBg },
  'tone-amber': { color: '#a87a2c', background: '#f9efd9' },
  'tone-violet': { color: '#77589b', background: '#f1eaf6' },
};

function Metric({ icon: Icon, label, value, suffix, tone }) {
  return (
    <article
      className="metric-card"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        minHeight: 96,
        padding: 20,
        border: `1px solid ${COLORS.line}`,
        borderRadius: 16,
        background: COLORS.surface,
        boxShadow: SHADOW.s,
        transition: `box-shadow 0.3s ${EASE}, border-color 0.3s ${EASE}`,
      }}
    >
      <span
        className="metric-icon"
        style={{ display: 'grid', placeItems: 'center', width: 44, height: 44, flex: 'none', borderRadius: 12, ...TONES[tone] }}
      >
        <Icon size={19} strokeWidth={2} />
      </span>
      <div className="metric-copy" style={{ minWidth: 0 }}>
        <span
          className="metric-label"
          style={{
            display: 'block',
            marginBottom: 6,
            color: COLORS.muted,
            fontSize: 10.5,
            fontWeight: 700,
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </span>
        <strong
          className="metric-value"
          style={{
            display: 'block',
            color: COLORS.ink,
            fontFamily: FONTS.ui,
            fontSize: 'clamp(20px, 1.8vw, 25px)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
          }}
        >
          {value}
          {suffix && <small style={{ marginLeft: 4, color: COLORS.muted2, fontSize: 11, fontWeight: 600 }}>{suffix}</small>}
        </strong>
      </div>
    </article>
  );
}

export default function Dashboard({ chargers }) {
  const available = chargers.filter((charger) => charger.available === true).length;
  const unavailable = chargers.filter((charger) => charger.available === false).length;
  const totalPower = chargers.reduce((sum, charger) => sum + charger.powerKw, 0);
  const priced = chargers.filter((charger) => charger.priceTnd != null);
  const average = priced.length ? `${priceFormat.format(priced.reduce((sum, charger) => sum + charger.priceTnd, 0) / priced.length)} TND` : 'Non renseigné';

  return (
    <section
      className="metrics-grid"
      aria-label="Statistiques des bornes filtrées"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 16,
        marginBottom: 24,
      }}
    >
      <Metric icon={Activity} label="Bornes affichées" value={numberFormat.format(chargers.length)} tone="tone-blue" />
      <Metric icon={CircleCheck} label="Disponibles" value={numberFormat.format(available)} tone="tone-green" />
      <Metric icon={CircleX} label="Indisponibles" value={numberFormat.format(unavailable)} tone="tone-red" />
      <Metric icon={Zap} label="Puissance installée" value={numberFormat.format(totalPower)} suffix="kW" tone="tone-amber" />
      <Metric icon={Wallet} label="Prix moyen / kWh" value={average} tone="tone-violet" />
    </section>
  );
}
