import { lerCSV, colunasNumericas, colunasCategoricas, media, desvio, pearson, regressao, agrupar, diferencaMedias, zscoreAtipicos, contarAusentes } from './estatistica.js';
import { esc } from './util.js';

const $ = (id) => document.getElementById(id);
const ROTULOS = {
  o2_pct: 'O₂ (%)', pressao_kpa: 'Pressão (kPa)', fluxo_cm_s: 'Fluxo de ar (cm/s)', taxa_propagacao_mm_s: 'Taxa de propagação (mm/s)',
  tempo_ignicao_s: 'Tempo de ignição (s)', indice_fumaca: 'Índice de fumaça (adim.)', espessura_mm: 'Espessura (mm)',
  material: 'Material', configuracao: 'Configuração do fluxo', resultado: 'Resultado', inspirado_em: 'Inspirado em',
};
const rot = (c) => ROTULOS[c] || c;
const fmt = (v, d = 2) => (Number.isFinite(v) ? v.toLocaleString('pt-BR', { maximumFractionDigits: d, minimumFractionDigits: d }) : '–');
const TEMA = { paper_bgcolor: '#131f33', plot_bgcolor: '#131f33', font: { color: '#e6edf7' }, margin: { t: 30, r: 15, b: 55, l: 60 }, legend: { orientation: 'h', y: -0.25 } };
const CFG = { responsive: true, displaylogo: false, locale: 'pt-BR' };

let base = { colunas: [], linhas: [] };
let simulado = true;
let num = []; let cat = [];

function origem() {
  $('origem').innerHTML = simulado
    ? '<span class="tipo simulado">Dados simulados</span> Os 360 ensaios de demonstração foram <b>gerados por computador</b>. As tendências qualitativas foram inspiradas em resumos do BASS-II (extinção por baixo fluxo entre ~1 e 5 cm/s, mais alta com menos O₂), mas <b>nenhum número é medição da NASA</b>.'
    : '<span class="tipo inferencia">Dados do usuário</span> Arquivo carregado localmente (não sai do seu navegador). A origem e a qualidade destes dados <b>não foram verificadas</b> por este site.';
}

function preparar(dados, ehSimulado) {
  base = dados; simulado = ehSimulado;
  num = colunasNumericas(base.linhas, base.colunas);
  cat = colunasCategoricas(base.linhas, base.colunas);
  origem();
  $('filtros').innerHTML = cat.slice(0, 4).map((c) => `<label>${esc(rot(c))} <select data-col="${esc(c)}"><option value="">Todos</option>${
    [...new Set(base.linhas.map((l) => l[c]).filter((v) => v !== null))].sort().map((v) => `<option>${esc(v)}</option>`).join('')}</select></label>`).join('');
  const op = (cols) => cols.map((c) => `<option value="${esc(c)}">${esc(rot(c))}</option>`).join('');
  $('x').innerHTML = op(num); $('y').innerHTML = op(num); $('cor').innerHTML = op(cat);
  if (num.includes('o2_pct')) $('x').value = 'o2_pct';
  $('y').value = num.includes('taxa_propagacao_mm_s') ? 'taxa_propagacao_mm_s' : num.find((c) => c !== $('x').value) || num[0];
  if (cat.includes('material')) $('cor').value = 'material';
  atualizar();
}

const filtradas = () => {
  const f = [...$('filtros').querySelectorAll('select')].filter((s) => s.value).map((s) => [s.dataset.col, s.value]);
  return base.linhas.filter((l) => f.every(([c, v]) => String(l[c]) === v));
};

function atualizar() {
  const L = filtradas();
  const x = $('x').value; const y = $('y').value; const cor = $('cor').value;
  const xs = L.map((l) => l[x]); const ys = L.map((l) => l[y]);
  const r = pearson(xs, ys); const reg = regressao(xs, ys);
  const ind = [[L.length.toLocaleString('pt-BR'), 'ensaios no filtro'], [fmt(media(ys)), `média de ${rot(y)}`], [fmt(r), 'correlação de Pearson (r)'], [reg ? fmt(reg.r2) : '–', 'R² da tendência linear']];
  if (base.colunas.includes('resultado')) {
    const comRes = L.filter((l) => l.resultado !== null);
    ind.splice(1, 0, [comRes.length ? `${fmt(100 * comRes.filter((l) => l.resultado === 'chama sustentada').length / comRes.length, 0)}%` : '–', 'com chama sustentada (entre ensaios com resultado)']);
  }
  $('indicadores').innerHTML = ind.map(([v, t]) => `<div class="indicador"><b>${v}</b><small>${esc(t)}</small></div>`).join('');

  const forca = !Number.isFinite(r) ? 'indefinida' : Math.abs(r) < 0.2 ? 'muito fraca' : Math.abs(r) < 0.4 ? 'fraca' : Math.abs(r) < 0.6 ? 'moderada' : 'forte';
  $('leitura').innerHTML = Number.isFinite(r)
    ? `<span class="tipo inferencia">Leitura automática</span> Associação ${forca} e ${r >= 0 ? 'positiva' : 'negativa'} entre ${esc(rot(x))} e ${esc(rot(y))} (r = ${fmt(r)}, n = ${reg?.n ?? 0}). ${simulado ? 'Como os dados são simulados, isso só demonstra a ferramenta.' : 'Isso descreve os dados carregados; não prova causa.'}`
    : 'Dados insuficientes para calcular correlação.';

  graficos(L, x, y, cor, reg);
  tabelas(L, y, cor);
}

function graficos(L, x, y, cor, reg) {
  if (!window.Plotly) { ['g-disp', 'g-mapa', 'g-caixa'].forEach((id) => { $(id).innerHTML = '<p style="padding:1rem">Não foi possível carregar o Plotly (sem internet?). As tabelas abaixo continuam funcionando.</p>'; }); return; }
  const grupos = cor ? [...new Set(L.map((l) => l[cor]))].sort() : [null];
  const traces = grupos.map((g) => {
    const G = L.filter((l) => !cor || l[cor] === g);
    return { type: 'scatter', mode: 'markers', name: String(g ?? 'todos'), x: G.map((l) => l[x]), y: G.map((l) => l[y]), marker: { size: 7, opacity: 0.75 },
      text: G.map((l) => l.ensaio || ''), hovertemplate: `%{text}<br>${rot(x)}: %{x}<br>${rot(y)}: %{y}<extra>%{fullData.name}</extra>` };
  });
  if (reg) {
    const vx = L.map((l) => l[x]).filter(Number.isFinite); const a = Math.min(...vx); const b = Math.max(...vx);
    traces.push({ type: 'scatter', mode: 'lines', name: `tendência linear (R² ${fmt(reg.r2)})`, x: [a, b], y: [a, b].map((v) => reg.intercepto + reg.inclinacao * v), line: { dash: 'dash', color: '#e6edf7' } });
  }
  Plotly.react('g-disp', traces, { ...TEMA, title: { text: `${rot(y)} × ${rot(x)}${simulado ? ' – DADOS SIMULADOS' : ''}`, font: { size: 14 } }, xaxis: { title: rot(x), gridcolor: '#2a3d5e' }, yaxis: { title: rot(y), gridcolor: '#2a3d5e' } }, CFG);

  if (['fluxo_cm_s', 'o2_pct', 'resultado'].every((c) => base.colunas.includes(c))) {
    const CORES = { 'chama sustentada': '#34d399', 'extinção por baixo fluxo': '#38bdf8', 'extinção por sopro': '#f87171' };
    const M = L.filter((l) => l.fluxo_cm_s > 0);
    const t = [...new Set(M.map((l) => l.resultado))].map((res) => {
      const G = M.filter((l) => l.resultado === res);
      return { type: 'scatter', mode: 'markers', name: res, x: G.map((l) => l.fluxo_cm_s), y: G.map((l) => l.o2_pct), marker: { color: CORES[res], size: 7, opacity: 0.8 } };
    });
    Plotly.react('g-mapa', t, { ...TEMA, title: { text: `${simulado ? 'Fluxo × O₂ por resultado (simulado)' : 'Fluxo × O₂ por resultado'}${L.length > M.length ? ` – ${L.length - M.length} ensaio(s) sem fluxo positivo omitido(s)` : ''}`, font: { size: 14 } }, xaxis: { title: 'Fluxo de ar (cm/s, escala log)', type: 'log', gridcolor: '#2a3d5e' }, yaxis: { title: 'O₂ (%)', gridcolor: '#2a3d5e' } }, CFG);
  } else { Plotly.purge('g-mapa'); $('g-mapa').innerHTML = '<p style="padding:1rem">O mapa precisa das colunas <code>fluxo_cm_s</code>, <code>o2_pct</code> e <code>resultado</code>.</p>'; }

  const caixas = grupos.map((g) => ({ type: 'box', name: String(g ?? 'todos'), y: L.filter((l) => !cor || l[cor] === g).map((l) => l[y]), boxpoints: 'outliers' }));
  Plotly.react('g-caixa', caixas, { ...TEMA, showlegend: false, title: { text: `${rot(y)} por ${rot(cor)}`, font: { size: 14 } }, yaxis: { title: rot(y), gridcolor: '#2a3d5e' } }, CFG);
}

function tabelas(L, y, cor) {
  const G = cor ? agrupar(L, cor, y) : [];
  $('tab-grupos').innerHTML = `<thead><tr><th>${esc(rot(cor))}</th><th>n válido</th><th>Média de ${esc(rot(y))}</th><th>Desvio-padrão</th></tr></thead><tbody>${
    G.map((g) => `<tr><td>${esc(g.grupo)}</td><td class="n">${g.n}</td><td class="n">${fmt(g.media, 3)}</td><td class="n">${fmt(g.desvio, 3)}</td></tr>`).join('')}
    <tr><th>Todos</th><td class="n">${L.filter((l) => Number.isFinite(l[y])).length}</td><td class="n">${fmt(media(L.map((l) => l[y])), 3)}</td><td class="n">${fmt(desvio(L.map((l) => l[y])), 3)}</td></tr></tbody>`;

  const nomes = G.map((g) => String(g.grupo));
  const [va, vb] = [$('ga').value, $('gb').value];
  const op = nomes.map((n) => `<option>${esc(n)}</option>`).join('');
  $('ga').innerHTML = op; $('gb').innerHTML = op;
  $('ga').value = nomes.includes(va) ? va : nomes[0] || ''; $('gb').value = nomes.includes(vb) ? vb : nomes[1] || nomes[0] || '';
  diferenca(L, y, cor);

  const aus = contarAusentes(L, base.colunas);
  $('tab-ausentes').innerHTML = `<thead><tr><th>Coluna</th><th>Ausentes</th></tr></thead><tbody>${base.colunas.filter((c) => aus[c]).map((c) => `<tr><td>${esc(rot(c))}</td><td class="n">${aus[c]}</td></tr>`).join('') || '<tr><td colspan="2">Nenhum valor ausente.</td></tr>'}</tbody>`;
  const at = zscoreAtipicos(L.map((l) => l[y]));
  $('tab-atipicos').innerHTML = `<thead><tr><th>Ensaio</th><th>${esc(rot(y))}</th></tr></thead><tbody>${at.map((i) => `<tr><td>${esc(L[i].ensaio ?? `linha ${i + 1}`)}</td><td class="n">${fmt(L[i][y], 3)}</td></tr>`).join('') || '<tr><td colspan="2">Nenhum valor atípico.</td></tr>'}</tbody>`;
}

function diferenca(L = filtradas(), y = $('y').value, cor = $('cor').value) {
  const a = $('ga').value; const b = $('gb').value;
  if (!cor || !a || a === b) { $('dif').textContent = 'Escolha dois grupos diferentes.'; return; }
  const d = diferencaMedias(L.filter((l) => String(l[cor] ?? '(vazio)') === a).map((l) => l[y]), L.filter((l) => String(l[cor] ?? '(vazio)') === b).map((l) => l[y]));
  $('dif').innerHTML = d
    ? `Média de ${esc(rot(y))}: <b>${esc(a)}</b> − <b>${esc(b)}</b> = <b>${fmt(d.diferenca, 3)}</b> (IC 95% aproximado: ${fmt(d.ic95[0], 3)} a ${fmt(d.ic95[1], 3)}; n = ${d.na} e ${d.nb}). ${d.significativa ? 'O intervalo não inclui zero: diferença estatisticamente detectável neste conjunto.' : 'O intervalo inclui zero: não há diferença detectável neste conjunto.'}`
    : 'Poucos dados nos grupos para comparar.';
}

$('filtros').addEventListener('change', atualizar);
['x', 'y', 'cor'].forEach((id) => $(id).addEventListener('change', atualizar));
['ga', 'gb'].forEach((id) => $(id).addEventListener('change', () => diferenca()));
$('arquivo').addEventListener('change', async (ev) => {
  const f = ev.target.files[0]; if (!f) return;
  const d = lerCSV(await f.text());
  if (colunasNumericas(d.linhas, d.colunas).length < 2) { alert('O CSV precisa de pelo menos duas colunas numéricas.'); return; }
  preparar(d, false);
});
const demo = async () => preparar(lerCSV(await (await fetch('dados/ensaios_simulados.csv')).text()), true);
$('restaurar').addEventListener('click', demo);
window.addEventListener('load', demo);
