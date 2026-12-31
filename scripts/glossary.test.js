import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadGlossaries } from './glossary-data.js';
import { buildDownload, DOWNLOAD } from './build-glossary-download.js';

const { GLOSSARY, VIBE_GLOSSARY, GLOSSARY_CATEGORIES, frontend, database } = loadGlossaries();
const lists = {
  general: Object.entries(GLOSSARY).map(([id, entry]) => ({ id, ...entry })),
  vibe: Object.entries(VIBE_GLOSSARY).map(([id, entry]) => ({ id, ...entry })),
  frontend: frontend.TERMS,
  database: database.TERMS
};

for (const [name, entries] of Object.entries(lists)) {
  test(`${name}: every entry has a source link or is marked with null`, () => {
    for (const { id, source } of entries) {
      if (source === null) continue;
      assert.ok(source?.title && /^https:\/\//.test(source.url), `${name}/${id} has no source`);
    }
  });
}

for (const [name, { TERMS, GLOSSARY_META }] of Object.entries({ frontend, database })) {
  test(`${name}: ids are unique, and related links and categories exist`, () => {
    const ids = new Set(TERMS.map(term => term.id));
    const categories = new Set(GLOSSARY_META.categories.map(category => category.id));
    assert.equal(ids.size, TERMS.length);
    for (const term of TERMS) {
      assert.ok(categories.has(term.category), `${term.id} has category ${term.category}`);
      for (const id of term.related) assert.ok(ids.has(id) && id !== term.id, `${term.id} links to ${id}`);
    }
  });
}

test('vibe: every category has a filter button', () => {
  for (const { id, category } of lists.vibe) assert.ok(GLOSSARY_CATEGORIES.includes(category), id);
});

test('the download matches the glossary data', () => {
  assert.equal(fs.readFileSync(DOWNLOAD, 'utf8'), buildDownload(), 'run node scripts/build-glossary-download.js');
});
