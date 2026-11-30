// Busca lexical BM25 com normalização em português e expansão por sinônimos.
// Em produção, seria combinada a embeddings (busca semântica); aqui roda 100% no navegador.

const STOP = new Set(('a o os as um uma uns umas de do da dos das em no na nos nas por pelo pela pelos pelas para pra com sem sob sobre ' +
  'e ou que qual quais quanto como onde quando porque se seu sua seus suas ao aos à às é são foi foram ser ter tem há entre ' +
  'mais menos muito muita isso esse essa este esta isto pode podem existe existem sobre the of and in on for to from with').split(' '));

// Cada grupo vira um "conceito" único; a primeira palavra é o nome do conceito.
const SINONIMOS = [
  ['oxigenio', 'oxigenio', 'o2', 'oxygen', 'enriquecida', 'enriquecido'],
  ['fluxo', 'fluxo', 'fluxos', 'ventilacao', 'ventilar', 'vento', 'escoamento', 'corrente', 'ar', 'flow', 'velocidade'],
  ['fumaca', 'fumaca', 'fumo', 'aerossol', 'aerossois', 'smoke', 'aerosol'],
  ['particulas', 'particula', 'particulas', 'poeira', 'po'],
  ['deteccao', 'deteccao', 'detectar', 'detector', 'detectores', 'alarme', 'alarmes', 'sensor', 'sensores', 'precoce'],
  ['solido', 'solido', 'solidos', 'material', 'materiais', 'tecido', 'tecidos', 'algodao', 'pmma', 'acrilico', 'nomex', 'sibal'],
  ['goticula', 'goticula', 'goticulas', 'gota', 'gotas', 'liquido', 'liquidos', 'droplet'],
  ['gasoso', 'gasoso', 'gasosos', 'gas', 'gases', 'jato'],
  ['extincao', 'extincao', 'extinguir', 'extingue', 'apagar', 'apaga', 'apagamento', 'quenching', 'blowoff', 'sopro'],
  ['supressao', 'supressao', 'suprimir', 'supressor', 'supressores', 'extintor', 'extintores', 'diluente', 'diluentes', 'nitrogenio'],
  ['propagacao', 'propagacao', 'propaga', 'espalhamento', 'espalha', 'crescimento', 'cresce', 'spread'],
  ['inflamabilidade', 'inflamabilidade', 'inflamavel', 'inflamaveis', 'flamabilidade', 'queima', 'queimam', 'combustao'],
  ['lunar', 'lunar', 'lua', 'lunares', 'artemis'],
  ['marte', 'marte', 'marciano', 'marciana', 'marcianos'],
  ['gravidade', 'gravidade', 'parcial', 'empuxo', 'microgravidade', 'flutuabilidade'],
  ['habitat', 'habitat', 'habitats', 'base', 'bases', 'moradia'],
  ['fuligem', 'fuligem', 'soot', 'radiacao', 'radiativa'],
  ['pressao', 'pressao', 'pressoes', 'atm', 'kpa'],
  ['atmosfera', 'atmosfera', 'atmosferas', 'cabine'],
  ['seguranca', 'seguranca', 'risco', 'riscos', 'perigo', 'perigoso', 'perigosa'],
  ['lacuna', 'lacuna', 'lacunas', 'limitacao', 'limitacoes', 'impedem', 'falta', 'desconhecido'],
  ['chamafria', 'fria', 'frias', 'invisivel', 'invisiveis'],
];
const MAPA = new Map();
for (const [conceito, ...palavras] of SINONIMOS) for (const p of palavras) MAPA.set(p, conceito);

export const normalizar = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/₂/g, '2').replace(/[^a-z0-9\s-]/g, ' ');

const radical = (t) => t.length > 4 ? t.replace(/(oes|aes|ais|eis|is|es|s)$/, '') : t;

export function tokens(texto) {
  const out = [];
  for (const bruto of normalizar(texto).split(/[\s-]+/)) {
    if (!bruto || STOP.has(bruto)) continue;
    const conceito = MAPA.get(bruto) || MAPA.get(radical(bruto));
    out.push(conceito ? `#${conceito}` : radical(bruto));
  }
  return out;
}

export class IndiceBM25 {
  constructor(docs, textoDe, { k1 = 1.4, b = 0.7 } = {}) {
    this.docs = docs; this.k1 = k1; this.b = b;
    this.tf = docs.map((d) => {
      const m = new Map();
      for (const t of tokens(textoDe(d))) m.set(t, (m.get(t) || 0) + 1);
      return m;
    });
    this.len = this.tf.map((m) => [...m.values()].reduce((a, c) => a + c, 0));
    this.media = this.len.reduce((a, c) => a + c, 0) / Math.max(1, docs.length);
    this.df = new Map();
    for (const m of this.tf) for (const t of m.keys()) this.df.set(t, (this.df.get(t) || 0) + 1);
  }
  idf(t) {
    const n = this.df.get(t) || 0;
    return Math.log(1 + (this.docs.length - n + 0.5) / (n + 0.5));
  }
  buscar(consulta, limite = 10) {
    const q = [...new Set(tokens(consulta))];
    if (!q.length) return [];
    return this.docs.map((doc, i) => {
      let pontos = 0; const termos = [];
      for (const t of q) {
        const f = this.tf[i].get(t);
        if (!f) continue;
        termos.push(t);
        pontos += this.idf(t) * (f * (this.k1 + 1)) / (f + this.k1 * (1 - this.b + this.b * this.len[i] / this.media));
      }
      return { doc, pontos, termos, cobertura: termos.length / q.length };
    }).filter((r) => r.pontos > 0).sort((a, b) => b.pontos - a.pontos).slice(0, limite);
  }
}
