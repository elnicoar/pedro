const FALLBACK = {
  appTitle: 'Pedro',
  coffeeBtn: 'Café',
  shareTitle: 'Compartir juego',
  helpTitle: 'Ayuda',
  playerName: 'Jugador',
  opponentName: 'Oponente {n}',
  turnYours: 'Tu turno',
  turnOther: 'Turno de {name}',
  deckLabel: 'Mazo',
  discardLabel: 'Pozo',
  cardsCount: '{n} carta',
  cardsCountPlural: '{n} cartas',
  emptyPile: 'Vacío',
  drawDeck: 'Robar del Mazo',
  drawDiscard: 'Robar del Pozo',
  discardBtn: 'Descartar',
  swapBtn: 'Cambiar',
  pedroBtn: 'Cantar Pedro',
  mirrorBtn: 'Espejito',
  viewScores: 'Ver Puntajes',
  clearLog: 'Limpiar log',
  newGame: 'Nueva partida',
  newRound: 'Nueva ronda',
  nextAi: 'Siguiente Movimiento AI',
  peekBannerPrefix: 'Mirada inicial:',
  peekBannerBody: 'elegí {n} carta{s} de tu mano. Las cartas en gris son las que miraron los oponentes.',
  startHandReady: 'Comenzar mano',
  startHandSkip: 'Saltar / Comenzar mano',
  diffEasy: 'Fácil',
  diffNormal: 'Normal',
  diffHard: 'Difícil',
  scoresTitle: 'Puntajes',
  noHandsYet: 'Todavía no se jugaron manos.',
  closeModal: 'Cerrar',
  nextHandModal: 'Siguiente mano',
  tabRules: 'Reglamento',
  tabGameplay: 'Gameplay',
  tabPrivacy: 'Privacidad y cookies',
  cookieText: 'Usamos cookies técnicas y de medición opcionales.',
  cookieMore: 'Más información',
  cookieReject: 'Rechazar',
  cookieAccept: 'Aceptar',
};

let currentLang = 'es';
let dict = { ...FALLBACK };

export async function loadLocale(lang = 'es') {
  const normalized = lang === 'en' ? 'en' : 'es';
  currentLang = normalized;
  try {
    const res = await fetch(`./locales/${normalized}.json`, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      dict = { ...FALLBACK, ...data };
      return dict;
    }
  } catch (_) {}
  dict = { ...FALLBACK };
  return dict;
}

export function getLang() {
  return currentLang;
}

export function t(key, vars = {}) {
  const raw = dict[key] ?? FALLBACK[key] ?? key;
  return String(raw).replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
}
