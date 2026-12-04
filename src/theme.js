// ============================================================
// EV TUNISIA — Design tokens & inline style helpers (React/HTML)
// Remplace les variables CSS : les couleurs, polices, rayons,
// ombres et espacements sont désormais des constantes JavaScript.
// ============================================================

export const COLORS = {
  paper: '#faf6ed',
  paperDeep: '#f2ead9',
  surface: '#fffdf8',
  surfaceSoft: '#faf4e8',
  ink: '#1b2a24',
  inkSoft: '#38493f',
  muted: '#5d6b61',
  muted2: '#6f776d',
  line: '#e6dcc9',
  lineStrong: '#d6c8b0',
  teal: '#2c6e62',
  tealDeep: '#1b4a43',
  clay: '#b85e3a',
  clayDeep: '#9c4a2a',
  saffron: '#e2ae4e',
  saffronLight: '#f0c272',
  ok: '#2c7a52',
  okBg: '#e9f2e7',
  okSoft: '#d5e8dc',
  bad: '#ad4739',
  badBg: '#faebe5',
  badSoft: '#f7d4cd',
  neutral: '#767e74',
  neutralBg: '#f1eee5',
};

export const FONTS = {
  ui: "'Manrope', ui-sans-serif, system-serif, -apple-system, sans-serif",
  display: "'Fraunces', 'Iowan Old Style', Georgia, serif",
};

export const RADIUS = {
  s: 8,
  m: 16,
  l: 22,
  xl: 30,
  full: 999,
};

export const SHADOW = {
  s: '0 1px 2px rgba(27, 42, 36, 0.05)',
  m: '0 2px 4px rgba(27, 42, 36, 0.04), 0 12px 20px -10px rgba(27, 42, 36, 0.35)',
  l: '0 4px 8px rgba(27, 42, 36, 0.05), 0 24px 48px -24px rgba(27, 42, 36, 0.4)',
  xl: '0 10px 40px -20px rgba(27, 42, 36, 0.5)',
};

export const EASE = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
export const EASE_SLOW = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)';
export const GUTTER = 'clamp(20px, 4vw, 60px)';

// ------------------------------------------------------------------
// Statuts (disponible / indisponible / non renseigné)
// ------------------------------------------------------------------

const STATUS_DOT_BG = {
  available: COLORS.ok,
  unavailable: COLORS.bad,
  unknown: COLORS.neutral,
};

const STATUS_DOT_SHADOW = {
  available: '0 0 0 2.5px rgba(44, 122, 82, 0.14)',
  unavailable: '0 0 0 2.5px rgba(173, 71, 57, 0.14)',
  unknown: '0 0 0 2.5px rgba(118, 126, 116, 0.14)',
};

const STATUS_BADGE_BG = {
  available: COLORS.okBg,
  unavailable: COLORS.badBg,
  unknown: COLORS.neutralBg,
};

const STATUS_BADGE_COLOR = {
  available: COLORS.ok,
  unavailable: COLORS.bad,
  unknown: COLORS.neutral,
};

/** Pastille de statut (petit rond). */
export function statusDotStyle(key, overrides = {}) {
  return {
    width: 7,
    height: 7,
    flex: 'none',
    borderRadius: '50%',
    background: STATUS_DOT_BG[key] || COLORS.neutral,
    boxShadow: STATUS_DOT_SHADOW[key],
    ...overrides,
  };
}

/** Couleur du libellé de statut en majuscules. */
export function statusTextColor(key) {
  return STATUS_BADGE_COLOR[key] || COLORS.neutral;
}

/** Pastille « DÉTAILS / statut » (badge arrondi). */
export function statusBadgeStyle(key, overrides = {}) {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '5px 9px',
    borderRadius: RADIUS.full,
    fontSize: 9,
    fontWeight: 800,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    background: STATUS_BADGE_BG[key] || COLORS.neutralBg,
    color: STATUS_BADGE_COLOR[key] || COLORS.neutral,
    ...overrides,
  };
}

// ------------------------------------------------------------------
// Éléments récurrents
// ------------------------------------------------------------------

/** Petit libellé de section (« section-kicker »). Le trait gauche
 *  reste un pseudo-élément géré dans le CSS résiduel. */
export function kickerStyle(overrides = {}) {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
    color: COLORS.clay,
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    ...overrides,
  };
}

/** Titre Fraunces (h2 de section / intro planificateur). */
export function displayTitleStyle(size, overrides = {}) {
  return {
    margin: 0,
    color: COLORS.ink,
    fontFamily: FONTS.display,
    fontSize: size,
    fontWeight: 600,
    lineHeight: 1.12,
    letterSpacing: '-0.01em',
    ...overrides,
  };
}

/** Pastille « compteur de résultats ». */
export const resultCountStyle = {
  display: 'grid',
  placeItems: 'center',
  minWidth: 32,
  height: 28,
  padding: '0 7px',
  borderRadius: RADIUS.full,
  background: '#edf2e9',
  color: COLORS.teal,
  fontSize: 11,
  fontWeight: 800,
  fontVariantNumeric: 'tabular-nums',
};

/** Ombre d'un panneau + bordure/rayon de base (les changements au
 *  survol restent dans le CSS résiduel). */
export const panelBase = {
  border: `1px solid ${COLORS.line}`,
  borderRadius: RADIUS.m,
  background: COLORS.surface,
  transition: `box-shadow 0.2s ${EASE}`,
};
