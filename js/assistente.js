// Assistente científico com recuperação de trechos (RAG extrativo, sem modelo de linguagem).
// Toda frase factual da resposta vem de um trecho com referência; inferências são separadas e rotuladas.
import { EXPERIMENTOS, FASES, TEMAS, todosTrechos } from './experimentos.js';
import { IndiceBM25, normalizar, tokens } from './busca.js';
import { REFERENCIAS } from './referencias.js';

const PADROES = [
  ['bass2', /\bbass[\s-]?(ii|2)\b/],
  ['bass', /\bbass\b(?![\s-]?(ii|2)\b)/],
  ['saffire', /\bsaffire\b/],
  ['samer', /\bsame[\s-]?(r|2)\b/],
  ['same', /\bsame\b(?![\s-]?(r|2)\b)/],
  ['daft', /\bdaft\b/],
  ['flex2', /\bflex[\s-]?2\b|\bcfi\b(?!-g)/],
  ['flex', /\bflex\b(?![\s-]?2\b)/],
  ['acme', /\bacme\b|\be-?field\b|\bcfi-g\b/],
  ['bre', /\bbre\b/],
  ['spice', /\bspice\b/],
  ['slice', /\bslice\b/],
  ['sofie', /\bsofie\b/],
];

export function detectarExperimentos(pergunta) {
  const t = normalizar(pergunta).replace(/\s+/g, ' ');
  return PADROES.filter(([, re]) => re.test(t)).map(([id]) => id);
}

const INFERENCIAS = {
  fluxo: 'Como as chamas em microgravidade são muito sensíveis a fluxos baixos, a ventilação da cabine parece ser uma variável operacional importante: reduzir o fluxo pode enfraquecer a chama, mas um aumento súbito pode reavivá-la.',
  oxigenio: 'Menos oxigênio estreita as condições em que o material continua queimando; atmosferas com mais oxigênio, propostas para exploração, precisam de testes específicos antes de qualquer conclusão.',
  deteccao: 'Se os detectores atuais foram projetados com dados de 1 g, detectar produtos de pirólise antes de a chama se formar parece ser a prioridade para espaçonaves.',
  fumaca: 'O tempo de transporte da fumaça até o detector e o “ruído” de partículas de fundo parecem ser tão importantes quanto o tipo de material.',
  extincao: 'Gotículas (FLEX) e sólidos (BASS/BASS-II) têm mecanismos de extinção diferentes; comparar supressores exige cuidado com a fase e a geometria do combustível.',
  supressao: 'Diluentes como N₂, CO₂ e hélio aparecem em vários experimentos; compará-los em uma mesma escala seria um bom indicador para o painel.',
  lunar: 'Resultados de microgravidade não valem diretamente para a Lua (cerca de 1/6 g): o empuxo volta parcialmente e a propagação pode até ser maior, como sugerem os testes em aeronave.',
  marte: 'Resultados de microgravidade não valem diretamente para Marte (cerca de 0,38 g); poeira, dormência e atmosfera do habitat acrescentam incertezas.',
  fuligem: 'Chamas com mais fuligem irradiam mais calor, o que pode facilitar a propagação para materiais vizinhos.',
  chamafria: 'Chamas frias invisíveis sugerem que sensores apenas ópticos podem não perceber toda combustão em andamento.',
  solido: 'Espessura, geometria e escala mudam o comportamento; resultados de amostras pequenas não equivalem a um incêndio real em cabine (motivo do Saffire).',
};

const MICRO_VS_PARCIAL = 'Microgravidade (ISS, Cygnus) não é o mesmo que gravidade parcial (Lua ≈ 0,17 g; Marte ≈ 0,38 g). Os dados da ISS não devem ser extrapolados sem novos testes ou modelos validados.';
const AVISO = 'Resposta gerada automaticamente a partir de resumos públicos. Não é recomendação de segurança certificada pela NASA.';

let indice;
const contexto = (t) => {
  const e = EXPERIMENTOS.find((x) => x.id === t.experimento);
  return e ? `${e.fases.map((f) => FASES[f]).join(' ')} ${e.temas.map((x) => TEMAS[x]).join(' ')}` : '';
};
const obterIndice = () => indice ||= new IndiceBM25(todosTrechos(), (t) => `${t.texto} ${t.tags.join(' ')} ${t.sigla} ${contexto(t)}`);

export function nivelEvidencia(nRefs) {
  if (nRefs >= 3) return { chave: 'moderada', texto: 'Moderada – várias fontes independentes tratam do tema' };
  if (nRefs === 2) return { chave: 'limitada', texto: 'Limitada – duas fontes tratam do tema' };
  if (nRefs === 1) return { chave: 'fraca', texto: 'Fraca – apenas uma fonte trata do tema' };
  return { chave: 'insuficiente', texto: 'Insuficiente – a base curada não tem evidências para esta pergunta' };
}

export function responder(pergunta, { maxFatos = 5 } = {}) {
  const exps = detectarExperimentos(pergunta);
  const conceitos = new Set(tokens(pergunta).filter((t) => t.startsWith('#')).map((t) => t.slice(1)));
  const comparar = exps.length >= 2 && /diferen|compar|versus|\bvs\b|entre/.test(normalizar(pergunta));
  let resultados = obterIndice().buscar(pergunta, 40);
  if (exps.length) {
    // Prioriza trechos dos experimentos citados, sem descartar os demais.
    resultados = resultados.map((r) => ({ ...r, pontos: r.pontos * (exps.includes(r.doc.experimento) ? 2 : 1) }))
      .sort((a, b) => b.pontos - a.pontos);
    for (const id of exps) {
      if (!resultados.some((r) => r.doc.experimento === id)) {
        const e = EXPERIMENTOS.find((x) => x.id === id);
        resultados.push({ doc: { ...e.trechos[0], id: `${id}-0`, experimento: id, sigla: e.sigla }, pontos: 0.01, termos: [], cobertura: 0 });
      }
    }
  }
  const topo = resultados[0]?.pontos || 0;
  const qConceitos = [...conceitos].map((c) => `#${c}`);
  const pertinente = (r) => exps.includes(r.doc.experimento) ||
    (qConceitos.length ? r.termos.some((t) => qConceitos.includes(t)) : r.cobertura >= 0.5);
  const FASE_DE = { solido: 'solido', goticula: 'liquido', gasoso: 'gasoso', fumaca: 'fumaca' };
  const fasesQ = [...conceitos].map((c) => FASE_DE[c]).filter(Boolean);
  const daFase = (r) => {
    const e = EXPERIMENTOS.find((x) => x.id === r.doc.experimento);
    return !fasesQ.length || !e || e.fases.some((f) => fasesQ.includes(f));
  };
  let relevantes = resultados.filter((r) => r.pontos >= topo * 0.3 && pertinente(r) && daFase(r));
  if (/quais (experimentos|investigac|estudos)/.test(normalizar(pergunta))) {
    const vistos = new Set();
    relevantes = relevantes.filter((r) => { const k = r.doc.experimento || r.doc.id; if (vistos.has(k)) return false; vistos.add(k); return true; });
  }
  let fatos = [];
  if (comparar) {
    for (const id of exps) fatos.push(...relevantes.filter((r) => r.doc.experimento === id).slice(0, 2));
  } else fatos = relevantes.slice(0, maxFatos);
  const suficiente = exps.length > 0 || (relevantes.length > 0 && (qConceitos.length ? topo >= 2 : topo >= 5));
  if (!suficiente) fatos = [];
  fatos = fatos.map((r) => ({ texto: r.doc.texto, sigla: r.doc.sigla, pontos: r.pontos, termos: r.termos, ref: REFERENCIAS[r.doc.ref] }));

  const tagsFatos = new Set(fatos.flatMap((f) => resultados.find((r) => r.doc.texto === f.texto)?.doc.tags || []));
  const inferencias = suficiente ? Object.entries(INFERENCIAS)
    .filter(([k]) => conceitos.has(k) || (tagsFatos.has(k) && conceitos.size === 0))
    .map(([, v]) => v).slice(0, 3) : [];

  const limites = [];
  if (conceitos.has('lunar') || conceitos.has('marte') || conceitos.has('habitat') || /\b(lua|marte)\b/.test(normalizar(pergunta))) limites.push(MICRO_VS_PARCIAL);
  if (fatos.some((f) => f.ref?.tipo.includes('sem resumo'))) limites.push('Uma das fontes não tem resumo público no NTRS; confira o documento completo.');
  if (suficiente) limites.push('A base curada deste protótipo usa resumos de 32 documentos do NTRS; dados brutos do PSI ainda não foram integrados.');

  const nRefs = new Set(fatos.map((f) => f.ref?.id)).size;
  return {
    pergunta, comparar, suficiente,
    experimentos: exps.map((id) => EXPERIMENTOS.find((e) => e.id === id)),
    fatos, inferencias, limites, aviso: AVISO,
    nivel: nivelEvidencia(suficiente ? nRefs : 0),
    recuperados: resultados.slice(0, 8).map((r) => ({ sigla: r.doc.sigla, texto: r.doc.texto, pontos: r.pontos, termos: r.termos, ref: r.doc.ref })),
  };
}

export const PERGUNTAS_EXEMPLO = [
  'Quais experimentos investigaram a combustão de materiais sólidos?',
  'Como o fluxo de ar influencia as chamas em microgravidade?',
  'Quais estudos apresentam dados sobre concentrações de oxigênio?',
  'Quais investigações são relevantes para detecção de fumaça?',
  'Quais condições experimentais foram utilizadas no BASS-II?',
  'Quais diferenças existem entre FLEX e Saffire?',
  'Quais resultados podem ajudar no planejamento de habitats lunares?',
  'Quais limitações impedem aplicar diretamente esses resultados em Marte?',
];
