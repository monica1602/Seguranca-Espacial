// Funções de análise exploratória usadas no painel de dados (equivalentes simples de Pandas/NumPy).

export function lerCSV(texto) {
  const t = texto.replace(/\r\n?/g, '\n');
  const primeira = t.split('\n').find((l) => l.trim()) || '';
  const sep = (primeira.match(/;/g) || []).length > (primeira.match(/,/g) || []).length ? ';' : ',';
  const regs = []; let reg = []; let campo = ''; let aspas = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (aspas) {
      if (c !== '"') campo += c;
      else if (t[i + 1] === '"') { campo += '"'; i++; } else aspas = false;
    } else if (c === '"') aspas = true;
    else if (c === sep) { reg.push(campo); campo = ''; }
    else if (c === '\n') { reg.push(campo); regs.push(reg); reg = []; campo = ''; }
    else campo += c;
  }
  if (campo || reg.length) { reg.push(campo); regs.push(reg); }
  const validos = regs.filter((r) => r.some((v) => v.trim()));
  if (!validos.length) return { colunas: [], linhas: [] };
  const colunas = validos[0].map((c) => c.trim());
  const dados = validos.slice(1).map((v) => {
    const o = {};
    colunas.forEach((c, i) => {
      const bruto = (v[i] ?? '').trim();
      const n = sep === ';' ? bruto.replace(',', '.') : bruto;
      o[c] = bruto === '' ? null : /^-?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(n) ? Number(n) : bruto;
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
