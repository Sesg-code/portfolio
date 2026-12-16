// Run node _i18n/build.mjs after changing the Russian pages.
// English is rendered at build time so shared links work without a translation service.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => readFileSync(join(root, path), 'utf8').replaceAll('\r\n', '\n');
const dictionary = JSON.parse(read('_i18n/en.json'));
const phrases = /[^"'\x60<>{}\r\n$]*[А-Яа-яёЁ][^"'\x60<>{}\r\n$]*/gu;
const files = [
  "index.html",
  "ribbons.js",
  "desktop.js",
  "smena/index.html",
  "packaging/index.html",
  "packaging/vitok.js",
  "quarters/index.html",
  "quarters/flats.js",
  "quarters/kit.js",
  "quarters/study.html",
  "quarters/study.js"
];

for (const path of files) {
  let text = read(path).replace(phrases, segment => {
    const key = segment.trim();
    if (!dictionary[key]) throw Error('Missing translation in ' + path + ' — ' + key);
    return segment.replace(key, () => dictionary[key]);
  })
    .replaceAll('lang="ru"', 'lang="en"')
    .replaceAll('"ru-RU"', '"en-GB"')
    .replaceAll('PluralRules("ru")', 'PluralRules("en")')
    .replaceAll('«', '“').replaceAll('»', '”');

  if (path === 'index.html') {
    text = text.replace(/(href|src)="(assets\/|styles\.css|language\.)/g, '$1="../$2');
  }
  if (path === 'desktop.js') {
    text = text.replaceAll('assets/', '../assets/')
      .replaceAll('../assets/smena-', 'smena/smena-')
      .replace('https://sesg-code.github.io/portfolio/?lang=ru', 'https://sesg-code.github.io/portfolio/en/')
      .replace('Group “${project.title}”', '${project.title} Group')
      .replace('${project.year} .', '${project.year}.')
      .replace('Aurora")} ,', 'Aurora")},');
  }
  if (path === 'smena/index.html') {
    text = text.replace(/(onest-\w+\.woff2|(?:day|eve)(?:off)?2000\.webp)/g, '../../smena/$1')
      .replaceAll('12 900 ₽', '₽12,900').replaceAll('0 ₽', '₽0');
  }
  if (path === 'packaging/index.html') {
    text = text.replace('../assets/', '../../assets/').replace('href="vitok.css"', 'href="../../packaging/vitok.css"');
  }
  if (path.startsWith('quarters/')) {
    text = text.replace(/href="(\w+\.css)"/g, 'href="../../quarters/$1"');
    if (path === 'quarters/flats.js') {
      text = text.replace(/"(\d+),(\d+)"/g, '"$1.$2"')
        .replace('${f.price} m RUB', '₽${f.price}m');
    }
  }
  if (/[а-яё]/i.test(text)) throw Error('Untranslated text in ' + path);
  const output = join(root, 'en', path);
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, text);
}
