import { readFileSync } from 'fs';
import { join } from 'path';

const root = process.cwd();

export function readFragment(name: string) {
  return readFileSync(join(root, 'content', 'fragments', `${name}.html`), 'utf8');
}

export function readScriptParts() {
  return ['part-01', 'part-02', 'part-03', 'part-04']
    .map((name) => readFileSync(join(root, 'content', 'scripts', `${name}.js`), 'utf8'))
    .join('\n');
}
