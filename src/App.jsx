import React, { useEffect, useMemo, useState } from 'react';
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, BatteryCharging, CircleCheck, Compass, Leaf, MapPin, RadioTower, Route, Zap } from 'lucide-react';
import { chargers } from './data/chargers.js';
import Dashboard from './components/Dashboard.jsx';
import Filters from './components/Filters.jsx';
import ChargerList from './components/ChargerList.jsx';
import ChargerMap from './components/ChargerMap.jsx';
import ChargerDetails from './components/ChargerDetails.jsx';
import TripPlanner from './components/TripPlanner.jsx';
import { getChargerStatus } from './data/chargerUtils.js';
import { COLORS, FONTS, SHADOW, EASE, GUTTER, kickerStyle } from './theme.js';

const INITIAL_FILTERS = { query: '', city: '', governorate: '', status: '', operator: '', power: '', price: '' };
const normalize = (value) => value.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const sectionHeadingStyle = {
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: 32,
  marginBottom: 28,
};

const heroPrimaryBase = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  textDecoration: 'none',
  fontSize: 13,
  fontWeight: 700,
};

export default function App() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [selectedCharger, setSelectedCharger] = useState(null);
  const [tripRoute, setTripRoute] = useState(null);
  const options = useMemo(() => ({
    cities: [...new Set(chargers.map((charger) => charger.city))].sort((a, b) => a.localeCompare(b, 'fr')),
    governorates: [...new Set(chargers.map((charger) => charger.governorate))].sort((a, b) => a.localeCompare(b, 'fr')),
    operators: [...new Set(chargers.map((charger) => charger.operator))].sort((a, b) => a.localeCompare(b, 'fr')),
  }), []);
  const filteredChargers = useMemo(() => chargers.filter((charger) => {
    const haystack = normalize([charger.name, charger.operator, charger.city, charger.governorate, charger.address].join(' '));
    if (filters.query && !haystack.includes(normalize(filters.query))) return false;
    if (filters.city && charger.city !== filters.city) return false;
    if (filters.governorate && charger.governorate !== filters.governorate) return false;
    if (filters.operator && charger.operator !== filters.operator) return false;
    if (filters.status && getChargerStatus(charger).label !== filters.status) return false;
    if (filters.power === '22 kW' && charger.powerKw !== 22) return false;
    if (filters.power === '50 kW' && charger.powerKw !== 50) return false;
    if (filters.power === '60 kW et plus' && charger.powerKw < 60) return false;
    if (filters.price === 'Prix renseigné' && charger.priceTnd == null) return false;
    if (filters.price === 'Prix non renseigné' && charger.priceTnd != null) return false;
    if (filters.price === '≤ 0,800 TND' && (charger.priceTnd == null || charger.priceTnd > 0.8)) return false;
    if (filters.price === '> 0,800 TND' && (charger.priceTnd == null || charger.priceTnd <= 0.8)) return false;
    return true;
  }), [filters]);
  useEffect(() => {
    if (selectedCharger && !filteredChargers.some((charger) => charger.id === selectedCharger.id)) {
      setSelectedCharger(null);
    }
  }, [filteredChargers, selectedCharger]);

  const selectCharger = (charger) => setSelectedCharger({ ...charger });
  const resetFilters = () => setFilters(INITIAL_FILTERS);

  return (
    <div className="app-shell" style={{ maxWidth: 1440, margin: '0 auto', padding: `0 ${GUTTER}` }}>
      <header
        className="site-header"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 900,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          height: 68,
          margin: `0 calc(-1 * ${GUTTER})`,
          padding: `0 ${GUTTER}`,
          background: 'rgba(250, 246, 237, 0.85)',
          borderBottom: '1px solid rgba(230, 220, 201, 0.9)',
          backdropFilter: 'blur(20px) saturate(150%)',
          WebkitBackdropFilter: 'blur(20px) saturate(150%)',
          transition: `background 0.3s ${EASE}`,
        }}
      >
        <a className="brand" href="#accueil" aria-label="EV Tunisie, accueil" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: COLORS.ink }}>
          <span
            className="brand-icon"
            style={{
              display: 'grid',
              placeItems: 'center',
              width: 36,
              height: 36,
              borderRadius: 11,
              background: 'linear-gradient(145deg, #c76a44, #a34d2d)',
              color: '#fff8ee',
              boxShadow: '0 4px 12px -6px rgba(156, 74, 42, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
              transition: `transform 0.2s ${EASE}, box-shadow 0.2s ${EASE}`,
            }}
          >
            <Compass size={23} strokeWidth={2.2} />
          </span>
          <span className="brand-name" style={{ fontFamily: FONTS.display, fontSize: 18, fontWeight: 700, lineHeight: 1, letterSpacing: '0.04em', color: COLORS.ink }}>
            EV TUNISIA
            <small style={{ display: 'block', marginTop: 4, color: COLORS.muted2, fontSize: 8, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase' }}>LOCALISEZ · TROUVEZ · RECHARGEZ</small>
          </span>
        </a>
        <nav className="header-nav" aria-label="Navigation principale" style={{ display: 'flex', alignItems: 'center', gap: 30, marginLeft: 'auto', marginRight: 12 }}>
          <a href="#planifier" style={{ position: 'relative', padding: '4px 0', color: COLORS.inkSoft, fontSize: 13, fontWeight: 600, textDecoration: 'none', transition: `color 0.2s ${EASE}` }}>Planifier</a>
          <a href="#explorer" style={{ position: 'relative', padding: '4px 0', color: COLORS.inkSoft, fontSize: 13, fontWeight: 600, textDecoration: 'none', transition: `color 0.2s ${EASE}` }}>Les bornes</a>
        </nav>
        <a
          className="header-location"
          href="#planifier"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            minHeight: 40,
            padding: '0 14px',
            border: `1px solid ${COLORS.lineStrong}`,
            borderRadius: 999,
            background: COLORS.surface,
            color: COLORS.ink,
            fontSize: 12,
            fontWeight: 700,
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            transition: `background 0.2s ${EASE}, color 0.2s ${EASE}, border-color 0.2s ${EASE}`,
          }}
        >
          Préparer un trajet <ArrowUpRight size={15} style={{ color: COLORS.clay, transition: `color 0.2s ${EASE}` }} />
        </a>
      </header>

      <main>
        <section
          className="hero"
          id="accueil"
          style={{
            position: 'relative',
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(380px, 0.9fr)',
            alignItems: 'center',
            gap: 'clamp(32px, 4vw, 64px)',
            overflow: 'hidden',
            margin: '32px 0 96px',
            padding: 'clamp(36px, 4vw, 60px)',
            border: `1px solid ${COLORS.line}`,
            borderRadius: 30,
            background: 'linear-gradient(135deg, #fbf3e5 0%, #f6efe0 48%, #eff1e7 100%)',
            boxShadow: SHADOW.xl,
          }}
        >
          <div className="hero-copy" style={{ position: 'relative', zIndex: 2, minWidth: 0, maxWidth: 640 }}>
            <span className="hero-kicker" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: COLORS.teal, fontSize: 10, fontWeight: 800, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: COLORS.saffron, boxShadow: '0 0 0 3px rgba(226, 174, 78, 0.18)' }} /> BORNES DE RECHARGE EN TUNISIE
            </span>
            <h1 style={{ margin: '20px 0 14px', color: COLORS.ink, fontFamily: FONTS.display, fontSize: 'clamp(38px, 4vw, 56px)', fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
              Rechargez votre voiture<br /><span style={{ color: COLORS.clay, fontStyle: 'italic' }}>partout en Tunisie.</span>
            </h1>
            <p style={{ maxWidth: '52ch', margin: 0, color: COLORS.muted, fontSize: 15.5, lineHeight: 1.7 }}>EV Tunisia vous aide à localiser les bornes, vérifier leur disponibilité et consulter leurs caractéristiques.</p>
            <div className="hero-actions" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px 24px', marginTop: 32 }}>
              <a
                className="hero-primary"
                href="#planifier"
                style={{
                  ...heroPrimaryBase,
                  minHeight: 48,
                  padding: '0 24px',
                  borderRadius: 999,
                  background: COLORS.clay,
                  color: '#fff8f1',
                  boxShadow: '0 14px 32px -16px rgba(184, 94, 58, 0.95)',
                  transition: `background 0.2s ${EASE}, transform 0.2s ${EASE}, box-shadow 0.2s ${EASE}`,
                }}
              >
                Planifier un trajet <ArrowRight size={16} />
              </a>
              <a
                className="hero-secondary"
                href="#explorer"
                style={{
                  ...heroPrimaryBase,
                  minHeight: 44,
                  padding: '0 12px',
                  color: COLORS.teal,
                  border: '1px solid transparent',
                  transition: `color 0.2s ${EASE}, border-color 0.2s ${EASE}`,
                }}
              >
                Voir les bornes <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-meta" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 22px', marginTop: 28, color: COLORS.muted, fontSize: 12, fontWeight: 600 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><CircleCheck size={14} style={{ color: COLORS.teal }} /> Recherche par ville</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Zap size={14} style={{ color: COLORS.teal }} /> Prix en TND</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><MapPin size={14} style={{ color: COLORS.teal }} /> Données de démonstration</span>
            </div>
          </div>
          <div
            className="hero-visual"
            aria-label={`Illustration du réseau EV Tunisia avec ${chargers.length} points de démonstration`}
            style={{
              position: 'relative',
              zIndex: 2,
              justifySelf: 'end',
              width: 'min(100%, 480px)',
              height: 350,
              overflow: 'hidden',
              padding: 24,
              border: '1px solid #1f4a40',
              borderRadius: 22,
              backgroundColor: '#14312b',
              backgroundImage: 'radial-gradient(350px 240px at 80% 10%, rgba(226, 174, 78, 0.18) 0%, rgba(226, 174, 78, 0) 70%), radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
              backgroundSize: 'auto, 20px 20px',
              boxShadow: '0 40px 80px -40px rgba(20, 49, 43, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
            }}
          >
            <div className="visual-topline" style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, color: '#a9c3b6', fontSize: 8.5, fontWeight: 700, letterSpacing: '0.15em' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#f6eddd' }}><span className="live-dot" style={{ width: 6, height: 6, borderRadius: '50%', background: '#63c48f', boxShadow: '0 0 0 3px rgba(99, 196, 143, 0.18)' }} /> EV TUNISIA / RÉSEAU</span>
              <span>TUNISIE · DÉMO</span>
            </div>
            <div className="route-illustration" style={{ position: 'absolute', top: 48, right: 16, bottom: 36, left: 16 }}>
              <span className="map-label label-tunis" style={{ position: 'absolute', zIndex: 2, top: '7%', right: '38%', color: '#cbd9c6', fontSize: 8, fontWeight: 800, letterSpacing: '0.13em' }}>TUNIS</span>
              <span className="map-label label-sousse" style={{ position: 'absolute', zIndex: 2, top: '45%', left: '55%', color: '#cbd9c6', fontSize: 8, fontWeight: 800, letterSpacing: '0.13em' }}>SOUSSE</span>
              <span className="map-label label-sfax" style={{ position: 'absolute', zIndex: 2, bottom: '28%', left: '16%', color: '#cbd9c6', fontSize: 8, fontWeight: 800, letterSpacing: '0.13em' }}>SFAX</span>
              <svg viewBox="0 0 440 250" role="presentation" aria-hidden="true" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: '100%', overflow: 'visible' }}>
                <path className="route-shadow" d="M296 38 C220 68 277 105 203 130 S244 187 142 218" fill="none" stroke="rgba(240, 180, 94, 0.15)" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
                <path className="route-line" d="M296 38 C220 68 277 105 203 130 S244 187 142 218" fill="none" stroke="#f0b45e" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 8" />
              </svg>
              <span className="route-node node-north" style={{ position: 'absolute', zIndex: 2, display: 'grid', placeItems: 'center', top: '1.5%', right: '24%', width: 32, height: 32, border: '1px solid rgba(140, 210, 168, 0.22)', borderRadius: '50%', background: '#1e4a3f', color: '#a8e0b8', boxShadow: '0 0 0 5px rgba(126, 200, 158, 0.05)' }}><MapPin size={15} /></span>
              <span className="route-node node-coast" style={{ position: 'absolute', zIndex: 2, display: 'grid', placeItems: 'center', top: '38%', left: '38%', width: 36, height: 36, border: '1px solid rgba(140, 210, 168, 0.22)', borderRadius: '50%', background: COLORS.clay, color: '#fff6e8', boxShadow: '0 0 0 7px rgba(184, 94, 58, 0.14)' }}><Zap size={14} /></span>
              <span className="route-node node-south" style={{ position: 'absolute', zIndex: 2, display: 'none', placeItems: 'center', width: 32, height: 32, border: '1px solid rgba(140, 210, 168, 0.22)', borderRadius: '50%', background: '#1e4a3f', color: '#a8e0b8', boxShadow: '0 0 0 5px rgba(126, 200, 158, 0.05)' }}><MapPin size={15} /></span>
              <span className="route-node node-stop" style={{ position: 'absolute', zIndex: 2, display: 'grid', placeItems: 'center', bottom: '24%', right: '18%', width: 28, height: 28, border: '1px solid rgba(226, 174, 78, 0.4)', borderRadius: '50%', background: COLORS.saffron, color: '#33280f', boxShadow: '0 0 0 5px rgba(126, 200, 158, 0.05)' }}><BatteryCharging size={16} /></span>
              <div className="visual-callout" style={{ position: 'absolute', zIndex: 3, top: 'auto', right: 0, bottom: 0, left: 0, display: 'flex', alignItems: 'center', gap: 9, padding: '10px 11px', border: '1px solid rgba(255, 255, 255, 0.07)', borderRadius: 12, background: 'rgba(22, 44, 38, 0.82)', backdropFilter: 'blur(6px) saturate(100%)', WebkitBackdropFilter: 'blur(6px) saturate(100%)' }}>
                <span className="callout-icon" style={{ display: 'grid', placeItems: 'center', width: 30, height: 30, flex: 'none', borderRadius: 8, background: '#2a4a3c', color: '#e8c55f' }}><Leaf size={16} /></span>
                <span style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: 2, minWidth: 0 }}>
                  <strong style={{ color: '#fff7e8', fontSize: 11, fontWeight: 700 }}>Des routes à imaginer</strong>
                  <small style={{ color: '#a9bfb0', fontSize: 9 }}>Une carte pensée pour les trajets d’ici.</small>
                </span>
                <ArrowUpRight size={15} style={{ flex: 'none', color: '#d4b44c' }} />
              </div>
            </div>
            <div className="visual-footer" style={{ position: 'absolute', right: 16, bottom: 14, left: 16, zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, color: '#a9c3b6', fontSize: 8.5, fontWeight: 700, letterSpacing: '0.03em' }}>
              <span><strong style={{ marginRight: 4, color: '#fff8ec', fontSize: 15, fontWeight: 700, letterSpacing: 0 }}>{chargers.length.toString().padStart(2, '0')}</strong> points dans l’aperçu</span>
              <span className="visual-demo-tag" style={{ padding: '4px 7px', borderRadius: 999, background: '#27443a', color: '#d4c29c', fontSize: 7.5, fontWeight: 800, letterSpacing: '0.1em' }}>DONNÉES DE DÉMO</span>
            </div>
          </div>
        </section>

        <section className="ideas-section" id="ideas" style={{ marginBottom: 96, scrollMarginTop: 96 }}>
          <div className="section-heading" style={sectionHeadingStyle}>
            <div><span className="section-kicker" style={kickerStyle()}>LES SERVICES EV TUNISIA</span><h2 style={{ margin: 0, color: COLORS.ink, fontFamily: FONTS.display, fontSize: 'clamp(28px, 3vw, 42px)', fontWeight: 600, lineHeight: 1.12, letterSpacing: '-0.01em' }}>Le réseau de recharge, en un coup d’œil.</h2></div>
            <p style={{ maxWidth: '44ch', margin: '0 0 4px', color: COLORS.muted, fontSize: 14, lineHeight: 1.68 }}>Localisez les stations, recherchez une borne selon vos besoins et consultez les indicateurs du réseau.</p>
          </div>
          <div className="idea-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 20 }}>
            <a className="idea-card idea-card-featured" href="#explorer" style={{ position: 'relative', display: 'flex', flexDirection: 'column', minHeight: 260, padding: 28, border: `1px solid ${COLORS.line}`, borderRadius: 16, background: 'linear-gradient(152deg, #fffdf8 0%, #f8efdd 100%)', boxShadow: SHADOW.s, textDecoration: 'none', color: 'inherit', transition: `transform 0.3s ${EASE}, box-shadow 0.3s ${EASE}, border-color 0.3s ${EASE}` }}>
              <span className="idea-icon" style={{ display: 'grid', placeItems: 'center', width: 48, height: 48, marginBottom: 24, borderRadius: 12, background: '#f5e6d5', color: COLORS.clay }}><MapPin size={19} /></span>
              <span className="idea-tag idea-tag-live" style={{ position: 'absolute', top: 28, right: 26, display: 'inline-flex', alignItems: 'center', gap: 5, color: COLORS.ok, fontSize: 8, fontWeight: 800, letterSpacing: '0.12em' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} /> DISPONIBLE</span>
              <h3 style={{ margin: '0 0 8px', color: COLORS.ink, fontSize: 19, fontWeight: 700, letterSpacing: '-0.01em' }}>Explorer les bornes</h3>
              <p style={{ maxWidth: '36ch', margin: 0, color: COLORS.muted, fontSize: 13.5, lineHeight: 1.66 }}>Recherchez une borne par nom ou ville et filtrez par disponibilité, puissance ou tarif.</p>
              <span className="idea-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 'auto', paddingTop: 20, color: COLORS.clay, fontSize: 12, fontWeight: 700 }}>Voir le réseau <ArrowUpRight size={15} style={{ transition: `transform 0.25s ${EASE}` }} /></span>
            </a>
            <a className="idea-card idea-card-featured" href="#planifier" style={{ position: 'relative', display: 'flex', flexDirection: 'column', minHeight: 260, padding: 28, border: `1px solid ${COLORS.line}`, borderRadius: 16, background: 'linear-gradient(152deg, #fffdf8 0%, #f8efdd 100%)', boxShadow: SHADOW.s, textDecoration: 'none', color: 'inherit', transition: `transform 0.3s ${EASE}, box-shadow 0.3s ${EASE}, border-color 0.3s ${EASE}` }}>
              <span className="idea-icon idea-icon-blue" style={{ display: 'grid', placeItems: 'center', width: 48, height: 48, marginBottom: 24, borderRadius: 12, background: '#e7efea', color: COLORS.teal }}><Route size={19} /></span>
              <span className="idea-tag idea-tag-live" style={{ position: 'absolute', top: 28, right: 26, display: 'inline-flex', alignItems: 'center', gap: 5, color: COLORS.ok, fontSize: 8, fontWeight: 800, letterSpacing: '0.12em' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} /> DISPONIBLE</span>
              <h3 style={{ margin: '0 0 8px', color: COLORS.ink, fontSize: 19, fontWeight: 700, letterSpacing: '-0.01em' }}>Préparer son trajet</h3>
              <p style={{ maxWidth: '36ch', margin: 0, color: COLORS.muted, fontSize: 13.5, lineHeight: 1.66 }}>Obtenez un aperçu des distances, des arrêts possibles et du coût énergétique estimé.</p>
              <span className="idea-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 'auto', paddingTop: 20, color: COLORS.clay, fontSize: 12, fontWeight: 700 }}>Lancer le planificateur <ArrowUpRight size={15} style={{ transition: `transform 0.25s ${EASE}` }} /></span>
            </a>
            <a className="idea-card idea-card-featured" href="#network-title" style={{ position: 'relative', display: 'flex', flexDirection: 'column', minHeight: 260, padding: 28, border: `1px solid ${COLORS.line}`, borderRadius: 16, background: 'linear-gradient(152deg, #fffdf8 0%, #f8efdd 100%)', boxShadow: SHADOW.s, textDecoration: 'none', color: 'inherit', transition: `transform 0.3s ${EASE}, box-shadow 0.3s ${EASE}, border-color 0.3s ${EASE}` }}>
              <span className="idea-icon idea-icon-gold" style={{ display: 'grid', placeItems: 'center', width: 48, height: 48, marginBottom: 24, borderRadius: 12, background: '#f8eed6', color: '#a87a2c' }}><Activity size={19} /></span>
              <span className="idea-tag idea-tag-live" style={{ position: 'absolute', top: 28, right: 26, display: 'inline-flex', alignItems: 'center', gap: 5, color: COLORS.ok, fontSize: 8, fontWeight: 800, letterSpacing: '0.12em' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} /> DISPONIBLE</span>
              <h3 style={{ margin: '0 0 8px', color: COLORS.ink, fontSize: 19, fontWeight: 700, letterSpacing: '-0.01em' }}>Suivre les statistiques</h3>
              <p style={{ maxWidth: '36ch', margin: 0, color: COLORS.muted, fontSize: 13.5, lineHeight: 1.66 }}>Consultez les indicateurs calculés à partir des bornes et des filtres sélectionnés.</p>
              <span className="idea-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 'auto', paddingTop: 20, color: COLORS.clay, fontSize: 12, fontWeight: 700 }}>Voir les indicateurs <ArrowUpRight size={15} style={{ transition: `transform 0.25s ${EASE}` }} /></span>
            </a>
          </div>
        </section>

        <TripPlanner chargers={chargers} onRouteCalculated={setTripRoute} onSelectCharger={(charger) => {
          setFilters(INITIAL_FILTERS);
          selectCharger(charger);
          document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' });
        }} />

        <section className="network-section" aria-labelledby="network-title" style={{ scrollMarginTop: 96 }}>
          <div className="section-heading network-heading" style={{ ...sectionHeadingStyle, marginBottom: 20 }}>
            <div><span className="section-kicker" style={kickerStyle()}>À VOUS DE JOUER</span><h2 id="network-title" style={{ margin: 0, color: COLORS.ink, fontFamily: FONTS.display, fontSize: 'clamp(28px, 3vw, 42px)', fontWeight: 600, lineHeight: 1.12, letterSpacing: '-0.01em' }}>Explorez le réseau.</h2></div>
            <span className="network-demo" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 10px', border: `1px solid ${COLORS.line}`, borderRadius: 999, background: COLORS.surface, color: COLORS.muted, fontSize: 8.5, fontWeight: 800, letterSpacing: '0.1em', whiteSpace: 'nowrap' }}><RadioTower size={14} style={{ color: COLORS.clay }} /> MODE DÉMONSTRATION</span>
          </div>
          <Dashboard chargers={filteredChargers} />

          <div className="demo-banner" style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 24, padding: '14px 18px', border: '1px solid #ebd9b8', borderRadius: 14, background: '#fbf3e2', color: '#7a6543', fontSize: 13, lineHeight: 1.55 }}>
            <span className="demo-banner-icon" style={{ display: 'grid', placeItems: 'center', width: 22, height: 22, flex: 'none', marginTop: 1, borderRadius: '50%', background: '#f1e0bd', color: '#8e6d33', fontSize: 12, fontWeight: 800 }}>i</span>
            <p style={{ margin: 0 }}><strong style={{ color: '#634f2a' }}>Mode démonstration :</strong> les bornes, adresses, coordonnées, prix et disponibilités affichés sont fictifs et ne sont pas actualisés en temps réel.</p>
          </div>

          <div className="explorer-layout" id="explorer" style={{ display: 'grid', gridTemplateColumns: 'minmax(340px, 0.78fr) minmax(0, 1.22fr)', gap: 24, alignItems: 'start', scrollMarginTop: 96 }}>
            <div className="explorer-left" style={{ display: 'flex', flexDirection: 'column', gap: 20, minWidth: 0 }}>
              <Filters filters={filters} setFilters={setFilters} options={options} onReset={resetFilters} />
              <ChargerList chargers={filteredChargers} selectedId={selectedCharger?.id} onSelect={selectCharger} />
            </div>
            <div className="explorer-right" style={{ display: 'flex', flexDirection: 'column', gap: 20, minWidth: 0 }}>
              <ChargerMap chargers={filteredChargers} selectedCharger={selectedCharger} onSelect={selectCharger} routeGeometry={tripRoute?.coordinates} suggestedChargerIds={tripRoute?.chargerIds} />
              <ChargerDetails charger={selectedCharger} onClose={() => setSelectedCharger(null)} onShowOnMap={(charger) => { selectCharger(charger); document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' }); }} />
            </div>
          </div>
        </section>
      </main>
      <footer style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, marginTop: 48, padding: '32px 0 30px', borderTop: `1px solid ${COLORS.line}`, color: COLORS.muted, fontSize: 12 }}>
        <span className="footer-brand" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: COLORS.clay, fontSize: 13.5, fontWeight: 800, letterSpacing: '0.06em' }}><Compass size={17} /> EV TUNISIA</span>
        <span>Localisez, trouvez et rechargez en Tunisie.</span>
        <span className="footer-demo" style={{ color: '#8a7a55' }}>Données de démonstration · TND</span>
      </footer>
    </div>
  );
}
