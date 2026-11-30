import { test } from 'node:test';
import assert from 'node:assert/strict';
import { responder, detectarExperimentos, nivelEvidencia, PERGUNTAS_EXEMPLO } from '../js/assistente.js';
import { normalizar, tokens } from '../js/busca.js';
import { REFERENCIAS } from '../js/referencias.js';

test('normalização remove acentos e trata subscritos', () => {
  assert.equal(normalizar('Combustão O₂'), 'combustao o2');
  assert.ok(tokens('concentrações de oxigênio').includes('#oxigenio'));
});

test('todas as perguntas de exemplo têm resposta com fatos citados', () => {
  for (const p of PERGUNTAS_EXEMPLO) {
    const r = responder(p);
    assert.ok(r.suficiente, p);
    assert.ok(r.fatos.length > 0, p);
    r.fatos.forEach((f) => assert.ok(f.ref && REFERENCIAS[f.ref.id], `${p}: fato sem referência`));
    assert.match(r.aviso, /Não é recomendação de segurança certificada/);
  }
});

test('reconhece experimentos e compara', () => {
  assert.deepEqual(detectarExperimentos('Quais condições no BASS-II?'), ['bass2']);
  const r = responder('Quais diferenças existem entre FLEX e Saffire?');
  assert.ok(r.comparar);
  const siglas = new Set(r.fatos.map((f) => f.sigla));
  assert.ok(siglas.has('FLEX') && siglas.has('Saffire'));
});

test('perguntas do BASS-II citam só fatos do BASS-II', () => {
  const r = responder('Quais condições experimentais foram utilizadas no BASS-II?');
  assert.ok(r.fatos.every((f) => f.sigla === 'BASS-II'));
});

test('sólidos não trazem experimentos de gotículas', () => {
  const r = responder(PERGUNTAS_EXEMPLO[0]);
  assert.ok(!r.fatos.some((f) => /FLEX/.test(f.sigla)));
});

test('Lua e Marte sempre trazem o aviso de gravidade parcial', () => {
  for (const p of ['Quais resultados podem ajudar no planejamento de habitats lunares?', 'O que vale para Marte?']) {
    const r = responder(p);
    assert.ok(r.limites.some((l) => /gravidade parcial/.test(l)), p);
  }
});

test('inferências ficam separadas dos fatos', () => {
  const r = responder('Como o fluxo de ar influencia as chamas em microgravidade?');
  assert.ok(r.inferencias.length > 0);
  const textosFatos = new Set(r.fatos.map((f) => f.texto));
  r.inferencias.forEach((i) => assert.ok(!textosFatos.has(i)));
});

test('recusa perguntas fora da base', () => {
  for (const p of ['Qual a receita de bolo de chocolate?', 'Quantos astronautas existem?', '???']) {
    const r = responder(p);
    assert.equal(r.suficiente, false, p);
    assert.equal(r.fatos.length, 0, p);
    assert.equal(r.nivel.chave, 'insuficiente', p);
  }
});

test('níveis de evidência', () => {
  assert.equal(nivelEvidencia(0).chave, 'insuficiente');
  assert.equal(nivelEvidencia(1).chave, 'fraca');
  assert.equal(nivelEvidencia(2).chave, 'limitada');
  assert.equal(nivelEvidencia(5).chave, 'moderada');
});
