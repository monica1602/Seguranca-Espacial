import { CRITERIOS } from './solucoes.js';

export const PESOS_PADRAO = Object.fromEntries(CRITERIOS.map((c) => [c.chave, c.peso]));

// Pontuação ponderada de 0 a 100 a partir de notas de 1 a 5.
export function pontuacao(notas, pesos = PESOS_PADRAO) {
  const total = Object.values(pesos).reduce((a, b) => a + b, 0);
  if (!total) return 0;
  return CRITERIOS.reduce((s, c) => s + (pesos[c.chave] || 0) * notas[c.chave], 0) / total * 20;
}

export const ranking = (solucoes, pesos = PESOS_PADRAO) =>
  solucoes.map((s) => ({ ...s, pontos: pontuacao(s.notas, pesos) })).sort((a, b) => b.pontos - a.pontos || a.id - b.id);
