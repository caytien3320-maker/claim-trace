import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
}

function need(rel) {
  if (!fs.existsSync(path.join(root, rel))) errors.push('missing ' + rel);
}

for (const rel of ['README.md', 'LICENSE', 'SKILL.md', 'references/verdicts.md', 'references/tracing.md', 'references/report.md']) {
  need(rel);
}

if (fs.existsSync(path.join(root, 'SKILL.md'))) {
  const skill = read('SKILL.md');
  if (!/^---\nname: claim-trace\n/.test(skill)) errors.push('SKILL.md name must be claim-trace');
  for (const ref of ['references/verdicts.md', 'references/tracing.md', 'references/report.md']) {
    if (!skill.includes(ref)) errors.push('SKILL.md does not mention ' + ref);
  }
}

function checkLinks(rel) {
  const text = read(rel);
  const dir = path.dirname(path.join(root, rel));
  for (const match of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].trim();
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const file = target.split('#')[0];
    if (!file) continue;
    const resolved = path.resolve(dir, file);
    if (!resolved.startsWith(root) || !fs.existsSync(resolved)) errors.push(rel + ' -> ' + target);
  }
}

for (const rel of ['README.md', 'SKILL.md', 'references/verdicts.md', 'references/tracing.md', 'references/report.md']) {
  if (fs.existsSync(path.join(root, rel))) checkLinks(rel);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('claim-trace check passed');
