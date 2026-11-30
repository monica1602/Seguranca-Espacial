import { responder, PERGUNTAS_EXEMPLO } from './assistente.js';
import { FASES, STATUS } from './experimentos.js';
import { esc, linkRef } from './util.js';

const chat = document.getElementById('chat');
const campo = document.getElementById('pergunta');

document.getElementById('sugestoes').innerHTML = PERGUNTAS_EXEMPLO.map((p) => `<button type="button">${esc(p)}</button>`).join('');

function tabelaComparacao(exps) {
  const linha = (n, f) => `<tr><th scope="row">${n}</th>${exps.map((e) => `<td>${f(e)}</td>`).join('')}</tr>`;
  return `<h4>Comparação lado a lado</h4><div class="tabela-rolagem"><table>
    <thead><tr><th>Aspecto</th>${exps.map((e) => `<th>${esc(e.sigla)}</th>`).join('')}</tr></thead><tbody>
    ${linha('Plataforma', (e) => esc(e.plataforma))}
    ${linha('Combustível', (e) => e.fases.map((f) => FASES[f]).join(', '))}
    ${linha('Situação', (e) => STATUS[e.status])}
    ${linha('Variáveis', (e) => esc(e.variaveis.slice(0, 4).join('; ')))}
    ${linha('Dados', (e) => esc(e.dados))}
    </tbody></table></div>`;
}

function renderizar(r) {
  if (!r.suficiente) {
    return `<span class="nivel insuficiente">Evidência: ${esc(r.nivel.texto)}</span>
      <p>Não encontrei trechos da base curada que respondam a esta pergunta, então prefiro não responder a inventar. Tente mencionar um tema (oxigênio, fluxo de ar, fumaça, gotículas, extinção, Lua…) ou um experimento (BASS-II, Saffire, FLEX…).</p>
      <p><small>${esc(r.aviso)}</small></p>`;
  }
  const exps = r.experimentos.length ? `<p><small>Experimentos reconhecidos na pergunta: ${r.experimentos.map((e) => `<a href="explorador.html?id=${e.id}">${esc(e.sigla)}</a>`).join(', ')}</small></p>` : '';
  return `<span class="nivel ${r.nivel.chave}">Evidência: ${esc(r.nivel.texto)}</span>${exps}
    <h4>O que as fontes dizem</h4>
    <ul>${r.fatos.map((f) => `<li><span class="tipo fato">${esc(f.sigla)}</span>${esc(f.texto)} ${f.ref ? linkRef(f.ref.id) : ''}</li>`).join('')}</ul>
    ${r.comparar && r.experimentos.length >= 2 ? tabelaComparacao(r.experimentos) : ''}
    ${r.inferencias.length ? `<h4>Inferências da equipe (não são resultados da NASA)</h4><ul>${r.inferencias.map((i) => `<li><span class="tipo inferencia">Inferência</span>${esc(i)}</li>`).join('')}</ul>` : ''}
    ${r.limites.length ? `<h4>Limites e lacunas</h4><ul>${r.limites.map((l) => `<li><span class="tipo lacuna">Limite</span>${esc(l)}</li>`).join('')}</ul>` : ''}
    <details><summary>Por que estes trechos? (transparência da busca)</summary>
      <table><thead><tr><th>Fonte</th><th>Pontuação</th><th>Termos encontrados</th></tr></thead><tbody>
      ${r.recuperados.map((x) => `<tr><td>${esc(x.sigla)} ${linkRef(x.ref)}</td><td>${x.pontos.toFixed(2)}</td><td>${esc(x.termos.join(', '))}</td></tr>`).join('')}
      </tbody></table></details>
    <p><small>${esc(r.aviso)}</small></p>`;
}

function perguntar(texto) {
  const p = texto.trim();
  if (!p) return;
  chat.insertAdjacentHTML('beforeend', `<div class="msg usuario">${esc(p)}</div><div class="msg">${renderizar(responder(p))}</div>`);
  chat.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.getElementById('form').addEventListener('submit', (ev) => { ev.preventDefault(); perguntar(campo.value); campo.value = ''; });
document.getElementById('sugestoes').addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (b) perguntar(b.textContent); });
const q = new URLSearchParams(location.search).get('q');
if (q) perguntar(q);
