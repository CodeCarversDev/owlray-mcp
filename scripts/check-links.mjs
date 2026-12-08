// Fails when a relative link in a Markdown file points to a missing file, or
// to a heading that does not exist. External links are not fetched.
//
//   node scripts/check-links.mjs

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function markdownFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') return [];
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return markdownFiles(path);
    return entry.name.endsWith('.md') ? [path] : [];
  });
}

// The anchor GitHub gives a heading.
function slug(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_\- ]/gu, '')
    .replace(/ /g, '-');
}

function withoutCode(text) {
  return text.replace(/^```[\s\S]*?^```/gm, '');
}

function anchors(file) {
  return new Set(
    [...withoutCode(readFileSync(file, 'utf8')).matchAll(/^#+ (.+)$/gm)].map((match) =>
      slug(match[1])
    )
  );
}

const problems = [];
for (const file of markdownFiles(root)) {
  const text = withoutCode(readFileSync(file, 'utf8'));
  for (const [, link] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^[a-z]+:/i.test(link)) continue;
    const [path, anchor] = link.split('#');
    const target = path ? resolve(dirname(file), path) : file;
    const where = `${relative(root, file)} -> ${link}`;
    if (!existsSync(target)) problems.push(`missing file: ${where}`);
    else if (anchor && target.endsWith('.md') && !anchors(target).has(anchor)) {
      problems.push(`missing heading: ${where}`);
    }
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All relative links resolve.');
