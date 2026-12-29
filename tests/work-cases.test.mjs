import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

/* Los nombres reales no se escriben acá: este repositorio es público. */
for (const [home, page, link] of [['index.html', 'mi-trabajo.html', 'mi-trabajo.html'], ['en.html', 'en/mi-trabajo.html', 'en/mi-trabajo.html'], ['pt.html', 'pt/mi-trabajo.html', 'pt/mi-trabajo.html']]) {
  test(`las historias de eagerworks son once y tres abren el inicio en ${home}`, async () => {
    const read = (route) => readFile(new URL('../dist/' + route, import.meta.url), 'utf8');
    const [homeHtml, pageHtml] = await Promise.all([read(home), read(page)]);
    const start = homeHtml.indexOf('id="eagerworks"');
    const teaser = homeHtml.slice(start, homeHtml.indexOf('</section>', start));
    assert.equal((teaser.match(/<article/g) ?? []).length, 3);
    assert.ok(teaser.includes(`href="${link}"`));
    assert.equal((pageHtml.match(/<article/g) ?? []).length, 11);
  });
}
