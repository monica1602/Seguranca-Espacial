// Funções de análise exploratória usadas no painel de dados (equivalentes simples de Pandas/NumPy).

export function lerCSV(texto) {
  const linhas = texto.replace(/\r/g, '').split('\n').filter((l) => l.trim());
  if (!linhas.length) return { colunas: [], linhas: [] };
  const sep = (linhas[0].match(/;/g) || []).length > (linhas[0].match(/,/g) || []).length ? ';' : ',';
  const partir = (l) => {
    const out = []; let atual = ''; let aspas = false;
    for (const c of l) {
      if (c === '"') aspas = !aspas;
      else if (c === sep && !aspas) { out.push(atual); atual = ''; } else atual += c;
    }
    out.push(atual);
    return out.map((v) => v.trim());
  };
  const colunas = partir(linhas[0]);
  const dados = linhas.slice(1).map((l) => {
    const v = partir(l); const o = {};
    colunas.forEach((c, i) => {
      const bruto = v[i] ?? '';
      const t = sep === ';' ? bruto.replace(',', '.') : bruto;
      o[c] = bruto === '' ? null : /^-?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t) ? Number(t) : bruto;
    });
    return o;
  });
  return { colunas, linhas: dados };
}

export const colunasNumericas = (linhas, colunas) =>
  colunas.filter((c) => linhas.some((l) => typeof l[c] === 'number') && linhas.every((l) => l[c] === null || typeof l[c] === 'number'));

export const colunasCategoricas = (linhas, colunas) => colunas.filter((c) => {
  const v = new Set(linhas.map((l) => l[c]).filter((x) => x !== null));
  return v.size > 1 && v.size <= 12 && [...v].some((x) => typeof x === 'string');
});

const validos = (xs) => xs.filter((x) => typeof x === 'number' && Number.isFinite(x));
export const media = (xs) => { const v = validos(xs); return v.length ? v.reduce((a, c) => a + c, 0) / v.length : NaN; };
export function desvio(xs) {
  const v = validos(xs); if (v.length < 2) return NaN;
  const m = media(v); return Math.sqrt(v.reduce((a, c) => a + (c - m) ** 2, 0) / (v.length - 1));
}

function pares(xs, ys) {
  const p = [];
  for (let i = 0; i < xs.length; i++) if (Number.isFinite(xs[i]) && Number.isFinite(ys[i])) p.push([xs[i], ys[i]]);
  return p;
}

export function pearson(xs, ys) {
  const p = pares(xs, ys); if (p.length < 3) return NaN;
  const mx = media(p.map((a) => a[0])); const my = media(p.map((a) => a[1]));
  let sxy = 0; let sxx = 0; let syy = 0;
  for (const [x, y] of p) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; }
  return sxx && syy ? sxy / Math.sqrt(sxx * syy) : NaN;
}

export function regressao(xs, ys) {
  const p = pares(xs, ys); if (p.length < 3) return null;
  const mx = media(p.map((a) => a[0])); const my = media(p.map((a) => a[1]));
  let sxy = 0; let sxx = 0;
  for (const [x, y] of p) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; }
  if (!sxx) return null;
  const inclinacao = sxy / sxx; const intercepto = my - inclinacao * mx;
  const r = pearson(xs, ys);
  return { inclinacao, intercepto, r2: r * r, n: p.length };
}

export function agrupar(linhas, chave, valor) {
  const g = new Map();
  for (const l of linhas) {
    const k = l[chave] ?? '(vazio)';
    if (!g.has(k)) g.set(k, []);
    g.get(k).push(l[valor]);
  }
  return [...g.entries()].map(([grupo, vs]) => ({ grupo, n: validos(vs).length, media: media(vs), desvio: desvio(vs) }))
    .sort((a, b) => String(a.grupo).localeCompare(String(b.grupo), 'pt'));
}

// Diferença de médias (Welch) com intervalo aproximado de 95% (aproximação normal).
export function diferencaMedias(a, b) {
  const va = validos(a); const vb = validos(b);
  if (va.length < 2 || vb.length < 2) return null;
  const d = media(va) - media(vb);
  const ep = Math.sqrt(desvio(va) ** 2 / va.length + desvio(vb) ** 2 / vb.length);
  return { diferenca: d, ic95: [d - 1.96 * ep, d + 1.96 * ep], significativa: ep > 0 && Math.abs(d / ep) > 1.96, na: va.length, nb: vb.length };
}

export function zscoreAtipicos(xs, limite = 3) {
  const m = media(xs); const s = desvio(xs);
  if (!Number.isFinite(s) || s === 0) return [];
  return xs.map((x, i) => ({ i, z: typeof x === 'number' ? (x - m) / s : NaN })).filter((o) => Number.isFinite(o.z) && Math.abs(o.z) > limite).map((o) => o.i);
}

export const contarAusentes = (linhas, colunas) => Object.fromEntries(colunas.map((c) => [c, linhas.filter((l) => l[c] === null).length]));
