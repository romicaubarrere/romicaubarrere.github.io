import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name);
  return entry.isDirectory() ? walk(path) : [path];
});
// El cuaderno "Ahora me dio por…" tiene su propio diseño documentado.
const sources = walk('src')
  .filter((path) => /\.(css|astro)$/.test(path))
  .filter((path) => !/brand-tokens|ahora|curiosity/i.test(path));

test('ningún texto del estudio baja de 12px', () => {
  for (const path of sources) {
    for (const [, size] of readFileSync(path, 'utf8').matchAll(/font(?:-size)?:(?:[^;}]*?[\s:])?([0-9.]+)px/g)) {
      assert.ok(Number(size) >= 12, `${path}: font-size de ${size}px`);
    }
  }
});

test('los colores compartidos se usan por su token', () => {
  const shared = /#(6b4a2a|93d694|3a2b08|f4e58c|5a4a12)\b/i;
  for (const path of sources) assert.doesNotMatch(readFileSync(path, 'utf8'), shared, path);
});
