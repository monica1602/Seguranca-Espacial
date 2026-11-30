import { SOLUCOES, CRITERIOS } from './solucoes.js';
import { ranking } from './motor.js';
import { esc } from './util.js';

const $ = (id) => document.getElementById(id);
const pos = new Map(ranking(SOLUCOES).map((s, i) => [s.id, { p: i + 1, pontos: s.pontos }]));
const DIF = ['todas', 'iniciante', 'intermediário', 'avançado'];
let dif = 'todas'; let ultimoFoco = null;

function desenhar() {
  $('filtros').innerHTML = DIF.map((d) => `<button data-d="${d}" class="${d === dif ? 'ativo' : ''}">${d === 'todas' ? 'Todas' : d[0].toUpperCase() + d.slice(1)}</button>`).join('');
  $('lista').innerHTML = SOLUCOES.filter((s) => dif === 'todas' || s.dificuldade === dif).map((s) => {
    const { p } = pos.get(s.id);
    return `<article class="cartao${p <= 3 ? ' destaque' : ''}"><div class="icone">${s.icone}</div>
      <span class="selo">Proposta ${s.id}</span><span class="selo${p <= 3 ? ' ok' : ''}">${p}º no ranking</span><span class="selo">${esc(s.dificuldade)}</span>
      <h3>${esc(s.nome)}</h3><p><i>${esc(s.nomeEn)}</i> – ${esc(s.slogan)}</p><p><small>${esc(s.categoria)}</small></p>
      <button class="botao sec" data-id="${s.id}">Ver ficha</button></article>`;
  }).join('');
}

function abrir(id) {
  const s = SOLUCOES.find((x) => x.id === id); const { p, pontos } = pos.get(id);
  ultimoFoco = document.activeElement;
  const li = (xs) => `<ul>${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  $('ficha').innerHTML = `<span class="selo">Proposta ${s.id}</span><span class="selo ok">${p}º · ${pontos.toFixed(0)} pontos</span>
    <h2 id="ficha-titulo">${s.icone} ${esc(s.nome)}</h2><p><i>${esc(s.nomeEn)}</i> – ${esc(s.slogan)}</p>
    <dl class="ficha">
      <dt>Categoria</dt><dd>${esc(s.categoria)}</dd><dt>Público-alvo</dt><dd>${esc(s.publico)}</dd><dt>Dificuldade</dt><dd>${esc(s.dificuldade)}</dd>
      <dt>Problema</dt><dd>${esc(s.problema)}</dd><dt>Solução</dt><dd>${esc(s.solucao)}</dd>
      <dt>Funcionalidades</dt><dd>${li(s.funcionalidades)}</dd><dt>Uso de IA</dt><dd>${esc(s.ia)}</dd>
      <dt>Ciência de dados</dt><dd>${esc(s.dadosCiencia)}</dd><dt>Tecnologias</dt><dd>${esc(s.tecnologias)}</dd>
      <dt>MVP de 48 h</dt><dd>${esc(s.mvp)}</dd><dt>Diferencial</dt><dd>${esc(s.diferencial)}</dd><dt>Riscos e limitações</dt><dd>${esc(s.riscos)}</dd>
      <dt>Notas (1–5)</dt><dd>${CRITERIOS.map((c) => `${esc(c.nome)}: <b>${s.notas[c.chave]}</b>`).join(' · ')}</dd>
      <dt>Justificativa</dt><dd>${esc(s.justificativa)}</dd>
    </dl><p><small>Notas são estimativas da equipe, não avaliações oficiais.</small></p>`;
  $('modal').classList.add('aberto'); $('fechar').focus();
}
const fechar = () => { $('modal').classList.remove('aberto'); ultimoFoco?.focus(); };

$('filtros').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { dif = b.dataset.d; desenhar(); } });
$('lista').addEventListener('click', (e) => { const b = e.target.closest('button[data-id]'); if (b) abrir(Number(b.dataset.id)); });
$('fechar').addEventListener('click', fechar);
$('modal').addEventListener('click', (e) => { if (e.target.id === 'modal') fechar(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('modal').classList.contains('aberto')) fechar(); });
desenhar();
const id = Number(new URLSearchParams(location.search).get('id'));
if (id) abrir(id);
