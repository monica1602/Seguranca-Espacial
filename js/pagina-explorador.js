import { EXPERIMENTOS, FASES, TEMAS, STATUS } from './experimentos.js';
import { IndiceBM25 } from './busca.js';
import { esc, linkRef, refCompleta } from './util.js';

const $ = (id) => document.getElementById(id);
const indice = new IndiceBM25(EXPERIMENTOS, (e) =>
  [e.sigla, e.nome, e.nomePt, e.resumo, e.variaveis.join(' '), e.aplicacao, e.fases.map((f) => FASES[f]).join(' '),
    e.temas.map((t) => TEMAS[t]).join(' '), ...e.trechos.map((t) => `${t.texto} ${t.tags.join(' ')}`)].join(' '));

const opcoes = (el, rotulo, mapa) => { el.innerHTML = `<option value="">${rotulo}</option>` + Object.entries(mapa).map(([k, v]) => `<option value="${k}">${v}</option>`).join(''); };
opcoes($('fase'), 'Todas as fases', FASES);
opcoes($('tema'), 'Todos os temas', TEMAS);
opcoes($('status'), 'Todas as situações', STATUS);

const seloStatus = (s) => `<span class="selo ${s === 'concluido' ? 'ok' : 'aviso'}">${STATUS[s]}</span>`;

function filtrar() {
  const q = $('q').value.trim();
  let lista = q ? indice.buscar(q, 50).map((r) => r.doc) : EXPERIMENTOS;
  lista = lista.filter((e) => (!$('fase').value || e.fases.includes($('fase').value))
    && (!$('tema').value || e.temas.includes($('tema').value))
    && (!$('status').value || e.status === $('status').value));
  $('contagem').textContent = `${lista.length} de ${EXPERIMENTOS.length} investigações${q ? ' (ordenadas por relevância)' : ''}`;
  $('lista').innerHTML = lista.map((e) => `<article class="cartao">
      <span class="selo">${esc(e.fases.map((f) => FASES[f]).join(' · '))}</span>${seloStatus(e.status)}
      <h3>${esc(e.sigla)}</h3>
      <p><small>${esc(e.nome)} – ${esc(e.nomePt)}</small></p>
      <p>${esc(e.resumo)}</p>
      <p><small>📍 ${esc(e.plataforma)} · 📄 ${e.refs.length} ${e.refs.length === 1 ? "fonte" : "fontes"}</small></p>
      <button class="botao sec" data-id="${e.id}">Ver evidências</button>
    </article>`).join('') || '<p>Nenhum experimento encontrado. Tente outro termo ou limpe os filtros.</p>';
}

let ultimoFoco = null;
function abrir(id) {
  const e = EXPERIMENTOS.find((x) => x.id === id);
  ultimoFoco = document.activeElement;
  $('ficha').innerHTML = `${seloStatus(e.status)}
    <h2 id="ficha-titulo">${esc(e.sigla)} – ${esc(e.nomePt)}</h2>
    <dl class="ficha">
      <dt>Nome oficial</dt><dd>${esc(e.nome)}</dd>
      <dt>Plataforma</dt><dd>${esc(e.plataforma)}</dd>
      <dt>Fases e temas</dt><dd>${esc([...e.fases.map((f) => FASES[f]), ...e.temas.map((t) => TEMAS[t])].join(' · '))}</dd>
      <dt>Variáveis</dt><dd><ul>${e.variaveis.map((v) => `<li>${esc(v)}</li>`).join('')}</ul></dd>
      <dt>Aplicação em segurança</dt><dd>${esc(e.aplicacao)}</dd>
      <dt>Situação dos dados</dt><dd>${esc(e.dados)}</dd>
    </dl>
    <h3>Evidências citadas</h3>
    <ul>${e.trechos.map((t) => `<li><span class="tipo fato">Fato citado</span>${esc(t.texto)} ${linkRef(t.ref)}</li>`).join('')}</ul>
    <h3>Referências</h3>
    <ol>${e.refs.map((r) => `<li>${refCompleta(r)}</li>`).join('')}</ol>
    <p><small>Os trechos são resumos em português feitos pela equipe a partir dos resumos públicos; confira sempre o documento original.</small></p>`;
  $('modal').classList.add('aberto');
  $('fechar').focus();
}
const fechar = () => { $('modal').classList.remove('aberto'); ultimoFoco?.focus(); };

function comparar() {
  const [a, b] = [$('a').value, $('b').value].map((id) => EXPERIMENTOS.find((e) => e.id === id));
  const linhas = [
    ['Nome', (e) => esc(e.nomePt)],
    ['Plataforma', (e) => esc(e.plataforma)],
    ['Situação', (e) => STATUS[e.status]],
    ['Fase do combustível', (e) => e.fases.map((f) => FASES[f]).join(', ')],
    ['Temas', (e) => e.temas.map((t) => TEMAS[t]).join(', ')],
    ['Variáveis', (e) => `<ul>${e.variaveis.map((v) => `<li>${esc(v)}</li>`).join('')}</ul>`],
    ['Aplicação', (e) => esc(e.aplicacao)],
    ['Dados', (e) => esc(e.dados)],
    ['Fontes', (e) => e.refs.map(linkRef).join(' ')],
  ];
  $('tabela-comp').innerHTML = `<thead><tr><th>Aspecto</th><th>${esc(a.sigla)}</th><th>${esc(b.sigla)}</th></tr></thead><tbody>${linhas.map(([n, f]) => `<tr><th scope="row">${n}</th><td>${f(a)}</td><td>${f(b)}</td></tr>`).join('')}</tbody>`;
  const avisos = [];
  if (!a.fases.some((f) => b.fases.includes(f))) avisos.push('Os combustíveis estão em fases diferentes; mecanismos de queima não são diretamente comparáveis.');
  if ((a.id === 'parcial') !== (b.id === 'parcial')) avisos.push('Um experimento é de gravidade parcial e o outro de microgravidade; não misture as conclusões.');
  if (a.plataforma !== b.plataforma) avisos.push('Plataformas e escalas diferentes (ex.: luva da ISS × Cygnus) mudam fluxo, tamanho e duração dos testes.');
  $('aviso-comp').innerHTML = `<b>Comparabilidade:</b> ${avisos.length ? avisos.map(esc).join(' ') : 'Mesma plataforma e fase; ainda assim confira condições de cada teste nas fontes.'}`;
}

const sel = EXPERIMENTOS.map((e) => `<option value="${e.id}">${esc(e.sigla)}</option>`).join('');
$('a').innerHTML = sel; $('b').innerHTML = sel;
$('a').value = 'bass2'; $('b').value = 'saffire';

['q', 'fase', 'tema', 'status'].forEach((id) => $(id).addEventListener('input', filtrar));
['a', 'b'].forEach((id) => $(id).addEventListener('change', comparar));
$('lista').addEventListener('click', (ev) => { const b = ev.target.closest('button[data-id]'); if (b) abrir(b.dataset.id); });
$('fechar').addEventListener('click', fechar);
$('modal').addEventListener('click', (ev) => { if (ev.target.id === 'modal') fechar(); });
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && $('modal').classList.contains('aberto')) fechar(); });

const params = new URLSearchParams(location.search);
if (params.get('q')) $('q').value = params.get('q');
filtrar(); comparar();
if (params.get('id')) abrir(params.get('id'));
