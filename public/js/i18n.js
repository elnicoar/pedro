const FALLBACK = {
  playerName: 'Jugador',
  opponentName: 'Oponente {n}',
  turnYours: 'Tu turno',
  turnOther: 'Turno de {name}',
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
