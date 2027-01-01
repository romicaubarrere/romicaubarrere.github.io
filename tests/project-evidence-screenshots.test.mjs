import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('capturas reales y de prueba con contexto, localización y tamaño limitado', async () => {
  const source = await readFile(new URL('../src/data/portfolio-projects.ts', import.meta.url), 'utf8');
  for (const [kind, file, labels] of [
    ['social', 'social-dashboard-20261230.webp', ['Captura real publicada', 'Real screenshot published', 'Captura real publicada em']],
    ['performance', 'performance-demo-20261231.webp', ['datos ficticios; no mide desempeño real', 'fictional data; not a measure of actual performance', 'dados fictícios; não mede desempenho real']],
  ]) {
    const img = await readFile(new URL('../public/images/project-evidence/' + file, import.meta.url));
    assert.equal(img.subarray(0, 4).toString(), 'RIFF');
    assert.equal(img.subarray(8, 12).toString(), 'WEBP');
    assert.ok(img.length <= 8 * 1024);
    for (const [index, locale] of ['es', 'en', 'pt'].entries()) {
      const line = source.split('\n').find(line => line.includes(kind + '-' + locale + '.svg'));
      assert.ok(line?.includes(file), locale + ': ' + kind);
      assert.ok(line.includes(labels[index]));
      assert.ok(line.includes('loading='));
      assert.ok(line.includes('alt='));
      assert.ok(line.includes('rel='));
    }
  }
  assert.equal((source.match(/7544048750265139200/g) ?? []).length, 3);
});
