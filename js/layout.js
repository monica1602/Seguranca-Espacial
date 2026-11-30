const PAGINAS = [
  ['index.html', 'Início'],
  ['explorador.html', 'Experimentos'],
  ['assistente.html', 'Assistente'],
  ['dados.html', 'Dados'],
  ['habitats.html', 'Lua e Marte'],
  ['solucoes.html', '10 propostas'],
  ['ranking.html', 'Ranking'],
  ['plano.html', 'Plano e MVP'],
  ['fontes.html', 'Fontes e método'],
];

const atual = location.pathname.split('/').pop() || 'index.html';
const topo = document.createElement('header');
topo.className = 'topo';
topo.innerHTML = `<div class="barra"><a class="marca" href="index.html">🔥 SpaceFire <span>Analytics</span></a><nav aria-label="Principal">${PAGINAS.map(
  ([href, nome]) => `<a href="${href}"${href === atual ? ' class="ativo" aria-current="page"' : ''}>${nome}</a>`
).join('')}</nav></div>`;
document.body.prepend(topo);

const rodape = document.createElement('footer');
rodape.innerHTML = 'Projeto para o NASA Space Apps Challenge 2026 – segurança contra incêndios em microgravidade. Os textos citam resumos públicos do <a href="https://ntrs.nasa.gov/" target="_blank" rel="noopener">NASA NTRS</a>; gráficos de dados usam valores <b>simulados</b> e rotulados. Nada aqui é recomendação de segurança certificada pela NASA. · <a href="https://github.com/monica1602/Seguranca-Espacial" target="_blank" rel="noopener">Código no GitHub</a>';
document.body.append(rodape);
