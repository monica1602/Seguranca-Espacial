import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { REFERENCIAS, ref } from '../js/referencias.js';
import { EXPERIMENTOS, TRECHOS_GERAIS, FASES, TEMAS, STATUS, todosTrechos } from '../js/experimentos.js';
import { SOLUCOES, CRITERIOS } from '../js/solucoes.js';
import { pontuacao, ranking } from '../js/motor.js';

test('referências têm ID NTRS e URL oficial', () => {
  for (const [id, r] of Object.entries(REFERENCIAS)) {
    assert.match(id, /^\d{11}$/);
    assert.equal(r.url, `https://ntrs.nasa.gov/citations/${id}`);
    assert.ok(r.titulo && r.autores && r.tipo);
  }
  assert.throws(() => ref('00000000000'));
});

test('experimentos são consistentes e todo trecho cita uma referência existente', () => {
  assert.ok(EXPERIMENTOS.length >= 12);
  assert.equal(new Set(EXPERIMENTOS.map((e) => e.id)).size, EXPERIMENTOS.length);
  for (const e of EXPERIMENTOS) {
    assert.ok(e.fases.every((f) => FASES[f]), e.id);
    assert.ok(e.temas.every((t) => TEMAS[t]), e.id);
    assert.ok(STATUS[e.status], e.id);
    assert.ok(e.refs.length && e.trechos.length, e.id);
    e.refs.forEach((r) => assert.ok(REFERENCIAS[r], `${e.id} → ${r}`));
    e.trechos.forEach((t) => assert.ok(REFERENCIAS[t.ref] && e.refs.includes(t.ref), `${e.id} → ${t.ref}`));
  }
  TRECHOS_GERAIS.forEach((t) => assert.ok(REFERENCIAS[t.ref]));
  assert.equal(new Set(todosTrechos().map((t) => t.id)).size, todosTrechos().length);
});

test('toda referência cadastrada é usada', () => {
  const usadas = new Set([...EXPERIMENTOS.flatMap((e) => e.refs), ...TRECHOS_GERAIS.map((t) => t.ref)]);
  const html = readdirSync('.').filter((f) => f.endsWith('.html')).map((f) => readFileSync(f, 'utf8')).join('');
  for (const id of Object.keys(REFERENCIAS)) assert.ok(usadas.has(id) || html.includes(id), id);
});

test('dez soluções com notas de 1 a 5 e ranking ponderado', () => {
  assert.equal(SOLUCOES.length, 10);
  assert.equal(CRITERIOS.reduce((a, c) => a + c.peso, 0), 100);
  for (const s of SOLUCOES) CRITERIOS.forEach((c) => assert.ok(s.notas[c.chave] >= 1 && s.notas[c.chave] <= 5, `${s.id} ${c.chave}`));
  const notas5 = Object.fromEntries(CRITERIOS.map((c) => [c.chave, 5]));
  assert.equal(pontuacao(notas5), 100);
  assert.deepEqual(ranking(SOLUCOES).slice(0, 3).map((s) => s.id), [1, 2, 3]);
  const soViab = Object.fromEntries(CRITERIOS.map((c) => [c.chave, c.chave === 'viabilidade' ? 1 : 0]));
  assert.equal(ranking(SOLUCOES, soViab)[0].notas.viabilidade, 5);
});

test('links internos das páginas apontam para arquivos existentes', () => {
  const paginas = readdirSync('.').filter((f) => f.endsWith('.html'));
  assert.ok(paginas.length >= 9);
  const fontes = [...paginas, ...readdirSync('js').map((f) => `js/${f}`)];
  for (const f of fontes) {
    for (const [, alvo] of readFileSync(f, 'utf8').matchAll(/(?:href|src)="([^"#?:]+\.(?:html|js|css))/g)) {
      const caminho = f.startsWith('js/') && alvo.endsWith('.js') ? `js/${alvo.replace(/^\.\//, '')}` : alvo.replace(/^\.\//, '');
      assert.ok(existsSync(caminho), `${f} → ${alvo}`);
    }
  }
});
