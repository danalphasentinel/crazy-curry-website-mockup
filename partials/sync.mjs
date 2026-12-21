// One copy of the header, footer, red card and bolt for every page.
// Edit the file in partials/, then run:  node partials/sync.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '..');

for (const page of readdirSync(site).filter(f => f.endsWith('.html'))) {
  const file = join(site, page);
  const before = readFileSync(file, 'utf8');
  const after = before.replace(/<!-- shared:(\w+) -->[\s\S]*?<!-- \/shared:\1 -->/g, (_, name) => {
    let part = readFileSync(join(here, `${name}.html`), 'utf8').trim();
    // Mark the page you are on in the main menu
    if (name === 'header') part = part.replace(`<li><a href="${page}">`, `<li><a href="${page}" aria-current="page">`);
    return `<!-- shared:${name} -->\n${part}\n<!-- /shared:${name} -->`;
  });
  if (after !== before) { writeFileSync(file, after); console.log('updated', page); }
}
