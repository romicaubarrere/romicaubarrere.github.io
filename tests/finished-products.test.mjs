import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

/* Pedido de Romina (29/12/2026): habITar abre la sección con sus números de calidad. */
/* Pedido de Romina (28/12/2026): Diecinueve, el Recetario, Social Hub y Performance Hub tienen una sección propia además de su libro.
   El código de los dos últimos es privado: no se enlaza. */
for (const route of ['index.html', 'en.html', 'pt.html']) {
  test(`los cuatro productos propios tienen sección propia antes del estante en ${route}`, async () => {
    const source = await readFile(new URL('../dist/' + route, import.meta.url), 'utf8');
    const start = source.indexOf('id="de-principio-a-fin"');
    assert.ok(start > 0 && start < source.indexOf('id="proyectos"'));
    const section = source.slice(start, source.indexOf('</section>', start));
    for (const url of ['https://diecinueve-uy.vercel.app/', 'https://recetario-familiar-three.vercel.app/']) assert.ok(section.includes(`href="${url}"`));
    for (const id of ['habitar', 'diecinueve', 'recetario-familiar', 'social-hub', 'performance-hub']) assert.match(section, new RegExp(`#project=${id}&(?:amp;)?page=0`));
    assert.ok(section.indexOf('#project=habitar') < section.indexOf('#project=diecinueve'));
    assert.match(section, /<b[^>]*>226<\/b>/);
    assert.doesNotMatch(section, /github\.com/i);
  });
}
