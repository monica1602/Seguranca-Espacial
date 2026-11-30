import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lerCSV, colunasNumericas, colunasCategoricas, media, desvio, pearson, regressao, agrupar, diferencaMedias, zscoreAtipicos, contarAusentes } from '../js/estatistica.js';

test('lê CSV com vírgula, aspas e ausentes', () => {
  const { colunas, linhas } = lerCSV('a,b,c\n1,"x, y",\n2.5,z,3\n');
  assert.deepEqual(colunas, ['a', 'b', 'c']);
  assert.deepEqual(linhas[0], { a: 1, b: 'x, y', c: null });
  assert.equal(linhas[1].a, 2.5);
});

test('lê CSV com célula multilinha e aspas escapadas', () => {
  const { linhas } = lerCSV('id,nota\n1,"linha 1\nlinha 2"\n2,"PMMA ""fino"""\n');
  assert.equal(linhas.length, 2);
  assert.equal(linhas[0].nota, 'linha 1\nlinha 2');
  assert.equal(linhas[1].nota, 'PMMA "fino"');
});

test('lê CSV com ponto e vírgula e decimal com vírgula', () => {
  const { linhas } = lerCSV('o2;taxa\n21;1,5\n16;0,8');
  assert.deepEqual(linhas, [{ o2: 21, taxa: 1.5 }, { o2: 16, taxa: 0.8 }]);
});

test('estatística descritiva, correlação e regressão', () => {
  assert.equal(media([1, 2, 3, null]), 2);
  assert.equal(desvio([2, 4, 4, 4, 5, 5, 7, 9]).toFixed(4), '2.1381');
  assert.equal(pearson([1, 2, 3, 4], [2, 4, 6, 8]), 1);
  assert.ok(Number.isNaN(pearson([1, 2], [1, 2])));
  const r = regressao([1, 2, 3, 4], [3, 5, 7, 9]);
  assert.equal(r.inclinacao, 2); assert.equal(r.intercepto, 1); assert.equal(r.r2, 1);
});

test('agrupamento, diferença de médias, atípicos e ausentes', () => {
  const L = [{ g: 'a', v: 1 }, { g: 'a', v: 3 }, { g: 'b', v: 10 }, { g: 'b', v: null }];
  assert.deepEqual(agrupar(L, 'g', 'v').map((x) => [x.grupo, x.n, x.media]), [['a', 2, 2], ['b', 1, 10]]);
  const d = diferencaMedias([10, 11, 12, 10, 11], [1, 2, 1, 2, 1]);
  assert.ok(d.significativa && d.ic95[0] > 0);
  const xs = [...Array(30).fill(1), 1.1, 0.9, 50, null];
  assert.deepEqual(zscoreAtipicos(xs), [32]);
  assert.deepEqual(contarAusentes(L, ['g', 'v']), { g: 0, v: 1 });
});

test('conjunto de demonstração está rotulado como simulado', () => {
  const { colunas, linhas } = lerCSV(readFileSync('dados/ensaios_simulados.csv', 'utf8'));
  assert.equal(linhas.length, 360);
  assert.ok(linhas.every((l) => l.dado === 'SIMULADO'));
  ['o2_pct', 'fluxo_cm_s', 'taxa_propagacao_mm_s'].forEach((c) => assert.ok(colunasNumericas(linhas, colunas).includes(c)));
  ['material', 'configuracao', 'resultado'].forEach((c) => assert.ok(colunasCategoricas(linhas, colunas).includes(c)));
});
