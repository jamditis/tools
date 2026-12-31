// Loads the browser glossary data files in Node.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

export const DOCS = path.resolve(import.meta.dirname, '../resource-kit/docs');

function evaluate(files, expression) {
  const code = files.map(file => fs.readFileSync(path.join(DOCS, file), 'utf8')).join('\n');
  return vm.runInNewContext(`${code}\n;(${expression})`, {});
}

export function loadGlossaries() {
  return {
    ...evaluate(['assets/glossary-data.js', 'vibe-coding/data/glossary-data.js'], '({ GLOSSARY, VIBE_GLOSSARY, GLOSSARY_CATEGORIES })'),
    frontend: evaluate(['vibe-coding/glossary-frontend/data.js'], '({ GLOSSARY_META, TERMS })'),
    database: evaluate(['vibe-coding/glossary-database/data.js'], '({ GLOSSARY_META, TERMS })')
  };
}
