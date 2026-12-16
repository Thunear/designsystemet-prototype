import { cpSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';

const template = readFileSync('template.html', 'utf8');
const page = template.replace(/<!-- include ([\w./-]+) -->/g, (_, path) =>
  readFileSync(path, 'utf8')
);
mkdirSync('dist', { recursive: true });
cpSync('public', 'dist', { recursive: true });
writeFileSync('dist/index.html', page);
console.log('Built dist/index.html');
