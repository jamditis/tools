#!/usr/bin/env node
// Writes resource-kit/docs/downloads/glossary.md from the glossary data file.
import fs from 'node:fs';
import path from 'node:path';
import { loadGlossaries, DOCS } from './glossary-data.js';

export const DOWNLOAD = path.join(DOCS, 'downloads/glossary.md');

export function buildDownload() {
  const { GLOSSARY } = loadGlossaries();
  const entries = Object.values(GLOSSARY);
  const categories = [...new Set(entries.map(entry => entry.category))];
  const sections = categories.map(category => {
    const items = entries.filter(entry => entry.category === category).map(entry => {
      const source = entry.source ? `Source: [${entry.source.title}](${entry.source.url})` : 'No source found';
      return `### ${entry.term}\n**In brief:** ${entry.short}\n\n${entry.full}\n\n${source}`;
    });
    return `## ${category}\n\n${items.join('\n\n')}`;
  });
  return `# Technical glossary for journalists

Plain-language definitions of technical terms you'll encounter when working with AI coding assistants.

---

${sections.join('\n\n---\n\n')}

---

*Created for the [Center for Cooperative Media](https://centerforcooperativemedia.org) AI Tools Resource Kit*
`;
}

if (process.argv[1] === import.meta.filename) fs.writeFileSync(DOWNLOAD, buildDownload());
