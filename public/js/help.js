const RULE_SECTIONS = [
  'valores',
  'mazo',
  'pozo',
  'habilidades',
  'espejito',
  'penalizaciones',
  'cantar',
  'descartar',
  'puntuacion',
];

const FALLBACK_RULES_HTML = `
  <h2>Reglamento rápido del Pedro</h2>
  <p>No se pudo cargar <code>index.html</code>. Revisá el reglamento completo en <a href="./index.html">index.html</a>.</p>
  <ul>
    <li><strong>Valores:</strong> As=1, numéricas=natural, J=11, Q=12, K=13, Q de Picas=0.</li>
    <li><strong>Habilidades (robando del mazo tapado y descartando esa carta):</strong> 7 mira propia, 8 mira ajena, 9 cambia a ciegas.</li>
    <li><strong>Cantar Pedro:</strong> al inicio del turno. Puntuación del cantor: sin cartas -30, menor estricto -10, si no suma cartas + 30.</li>
  </ul>
`;

export async function loadHelpRulesHtml() {
  try {
    const res = await fetch('./index.html', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const chunks = RULE_SECTIONS
      .map((id) => doc.getElementById(id))
      .filter(Boolean)
      .map((el) => el.outerHTML);

    if (chunks.length === 0) return FALLBACK_RULES_HTML;
    return `<h2>Reglas del Pedro</h2>${chunks.join('\n')}`;
  } catch {
    return FALLBACK_RULES_HTML;
  }
}
