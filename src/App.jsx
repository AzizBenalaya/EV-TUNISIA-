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

const INITIAL_FILTERS = { query: '', city: '', governorate: '', status: '', operator: '', power: '', price: '' };
const normalize = (value) => value.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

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
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#accueil" aria-label="EV Tunisie, accueil">
          <span className="brand-icon"><Compass size={23} strokeWidth={2.2} /></span>
          <span className="brand-name">EV TUNISIA<small>LOCALISEZ · TROUVEZ · RECHARGEZ</small></span>
        </a>
        <nav className="header-nav" aria-label="Navigation principale">
          <a href="#planifier">Planifier</a>
          <a href="#explorer">Les bornes</a>
        </nav>
        <a className="header-location" href="#planifier">Préparer un trajet <ArrowUpRight size={15} /></a>
      </header>

      <main>
        <section className="hero" id="accueil">
          <div className="hero-copy">
            <span className="hero-kicker"><span /> BORNES DE RECHARGE EN TUNISIE</span>
            <h1>Rechargez votre voiture<br /><span>partout en Tunisie.</span></h1>
            <p>EV Tunisia vous aide à localiser les bornes, vérifier leur disponibilité et consulter leurs caractéristiques.</p>
            <div className="hero-actions">
              <a className="hero-primary" href="#planifier">Planifier un trajet <ArrowRight size={16} /></a>
              <a className="hero-secondary" href="#explorer">Voir les bornes <ArrowDown size={15} /></a>
            </div>
            <div className="hero-meta"><span><CircleCheck size={14} /> Recherche par ville</span><span><Zap size={14} /> Prix en TND</span><span><MapPin size={14} /> Données de démonstration</span></div>
          </div>
          <div className="hero-visual" aria-label={`Illustration du réseau EV Tunisia avec ${chargers.length} points de démonstration`}>
            <div className="visual-topline"><span><span className="live-dot" /> EV TUNISIA / RÉSEAU</span><span>TUNISIE · DÉMO</span></div>
            <div className="route-illustration">
              <span className="map-label label-tunis">TUNIS</span>
              <span className="map-label label-sousse">SOUSSE</span>
              <span className="map-label label-sfax">SFAX</span>
              <svg viewBox="0 0 440 250" role="presentation" aria-hidden="true">
                <path className="route-shadow" d="M296 38 C220 68 277 105 203 130 S244 187 142 218" />
                <path className="route-line" d="M296 38 C220 68 277 105 203 130 S244 187 142 218" />
              </svg>
              <span className="route-node node-north"><MapPin size={15} /></span>
              <span className="route-node node-coast"><Zap size={14} /></span>
              <span className="route-node node-south"><MapPin size={15} /></span>
              <span className="route-node node-stop"><BatteryCharging size={16} /></span>
              <div className="visual-callout"><span className="callout-icon"><Leaf size={16} /></span><span><strong>Des routes à imaginer</strong><small>Une carte pensée pour les trajets d’ici.</small></span><ArrowUpRight size={15} /></div>
            </div>
            <div className="visual-footer"><span><strong>{chargers.length.toString().padStart(2, '0')}</strong> points dans l’aperçu</span><span className="visual-demo-tag">DONNÉES DE DÉMO</span></div>
          </div>
        </section>

        <section className="ideas-section" id="ideas">
          <div className="section-heading">
            <div><span className="section-kicker">LES SERVICES EV TUNISIA</span><h2>Le réseau de recharge, en un coup d’œil.</h2></div>
            <p>Localisez les stations, recherchez une borne selon vos besoins et consultez les indicateurs du réseau.</p>
          </div>
          <div className="idea-grid">
            <a className="idea-card idea-card-featured" href="#explorer">
              <span className="idea-icon"><MapPin size={19} /></span>
              <span className="idea-tag idea-tag-live"><span /> DISPONIBLE</span>
              <h3>Explorer les bornes</h3>
              <p>Recherchez une borne par nom ou ville et filtrez par disponibilité, puissance ou tarif.</p>
              <span className="idea-link">Voir le réseau <ArrowUpRight size={15} /></span>
            </a>
            <a className="idea-card idea-card-featured" href="#planifier">
              <span className="idea-icon idea-icon-blue"><Route size={19} /></span>
              <span className="idea-tag idea-tag-live"><span /> DISPONIBLE</span>
              <h3>Préparer son trajet</h3>
              <p>Obtenez un aperçu des distances, des arrêts possibles et du coût énergétique estimé.</p>
              <span className="idea-link">Lancer le planificateur <ArrowUpRight size={15} /></span>
            </a>
            <a className="idea-card idea-card-featured" href="#network-title">
              <span className="idea-icon idea-icon-gold"><Activity size={19} /></span>
              <span className="idea-tag idea-tag-live"><span /> DISPONIBLE</span>
              <h3>Suivre les statistiques</h3>
              <p>Consultez les indicateurs calculés à partir des bornes et des filtres sélectionnés.</p>
              <span className="idea-link">Voir les indicateurs <ArrowUpRight size={15} /></span>
            </a>
          </div>
        </section>

        <TripPlanner chargers={chargers} onRouteCalculated={setTripRoute} onSelectCharger={(charger) => {
          setFilters(INITIAL_FILTERS);
          selectCharger(charger);
          document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' });
        }} />

        <section className="network-section" aria-labelledby="network-title">
          <div className="section-heading network-heading">
            <div><span className="section-kicker">À VOUS DE JOUER</span><h2 id="network-title">Explorez le réseau.</h2></div>
            <span className="network-demo"><RadioTower size={14} /> MODE DÉMONSTRATION</span>
          </div>
          <Dashboard chargers={filteredChargers} />

          <div className="demo-banner"><span className="demo-banner-icon">i</span><p><strong>Mode démonstration :</strong> les bornes, adresses, coordonnées, prix et disponibilités affichés sont fictifs et ne sont pas actualisés en temps réel.</p></div>

          <div className="explorer-layout" id="explorer">
            <div className="explorer-left">
              <Filters filters={filters} setFilters={setFilters} options={options} onReset={resetFilters} />
              <ChargerList chargers={filteredChargers} selectedId={selectedCharger?.id} onSelect={selectCharger} />
            </div>
            <div className="explorer-right">
              <ChargerMap chargers={filteredChargers} selectedCharger={selectedCharger} onSelect={selectCharger} routeGeometry={tripRoute?.coordinates} suggestedChargerIds={tripRoute?.chargerIds} />
              <ChargerDetails charger={selectedCharger} onClose={() => setSelectedCharger(null)} onShowOnMap={(charger) => { selectCharger(charger); document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' }); }} />
            </div>
          </div>
        </section>
      </main>
      <footer><span className="footer-brand"><Compass size={17} /> EV TUNISIA</span><span>Localisez, trouvez et rechargez en Tunisie.</span><span className="footer-demo">Données de démonstration · TND</span></footer>
    </div>
  );
}
