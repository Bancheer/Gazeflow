// Собирает статичные страницы из src/ в корень проекта: node build.mjs
// Зависимостей нет. Готовые *.html и assets/ можно сразу выкладывать на хостинг.
import { readFileSync, writeFileSync } from 'node:fs';
import { pages, layout } from './src/pages.mjs';

for (const page of pages) writeFileSync(`${page.file}.html`, layout(page));

// В src/styles.css размеры записаны в пикселях макета: 24u = 24px на холсте 1440 / 768 / 360.
const css = readFileSync('src/styles.css', 'utf8')
  .replace(/(?<![\w.#-])(-?(?:\d+\.)?\d+)u\b/g, 'calc($1*var(--u))');
writeFileSync('assets/styles.css', css);
console.log(`Готово: ${pages.length} страниц и assets/styles.css`);
