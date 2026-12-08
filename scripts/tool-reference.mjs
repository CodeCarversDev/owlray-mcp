// Generates docs/reference/tools.md from docs/reference/tools.json, the tool
// export of the OwlRay MCP server. The page is never edited by hand.
//
//   node scripts/tool-reference.mjs           write the page
//   node scripts/tool-reference.mjs --check   fail if the page is out of date

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const exportPath = join(root, 'docs/reference/tools.json');
const pagePath = join(root, 'docs/reference/tools.md');

// JavaScript's safe-integer bounds say nothing a reader needs.
const UNBOUNDED = Number.MAX_SAFE_INTEGER;

const HINTS = [
  ['readOnlyHint', 'Read-only'],
  ['destructiveHint', 'Destructive'],
  ['idempotentHint', 'Idempotent'],
  ['openWorldHint', 'Open world'],
];

function code(text) {
  return `\`${text}\``;
}

function cell(text) {
  return String(text).replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim();
}

// A Markdown table padded the way Prettier pads it, so the page passes a
// Prettier check unchanged.
function table(header, rows) {
  const cells = [header, ...rows].map((row) => row.map(cell));
  const widths = header.map((_, i) => Math.max(3, ...cells.map((row) => row[i].length)));
  const line = (row) => `| ${row.map((text, i) => text.padEnd(widths[i])).join(' | ')} |`;
  const rule = `| ${widths.map((width) => '-'.repeat(width)).join(' | ')} |`;
  return [line(cells[0]), rule, ...cells.slice(1).map(line)].join('\n');
}

// `unit` is [singular, plural], such as [' character', ' characters'].
function bounds(min, max, unit = ['', '']) {
  const low = min !== undefined && Math.abs(min) < UNBOUNDED ? min : undefined;
  const high = max !== undefined && Math.abs(max) < UNBOUNDED ? max : undefined;
  const units = (n) => (n === 1 ? unit[0] : unit[1]);
  if (low !== undefined && high !== undefined) return `${low} to ${high}${units(high)}`;
  if (low !== undefined) return `at least ${low}${units(low)}`;
  if (high !== undefined) return `at most ${high}${units(high)}`;
  return undefined;
}

// The branches of a union, flattened, without the `not: {}` branch a schema
// generator adds for an optional value.
function branches(schema) {
  return schema.anyOf.flatMap((branch) =>
    branch.anyOf
      ? branches(branch)
      : branch.not && Object.keys(branch.not).length === 0
        ? []
        : [branch]
  );
}

function typeOf(schema) {
  if (schema.anyOf && !schema.type) {
    const options = branches(schema);
    // A union of every JSON type is just "any JSON value".
    return options.length >= 4 ? 'any JSON value' : options.map(typeOf).join(' or ');
  }
  if (schema.const !== undefined) return code(JSON.stringify(schema.const));
  if (schema.enum) return schema.enum.map((value) => code(JSON.stringify(value))).join(', ');
  const parts = [];
  if (schema.type === 'array') {
    parts.push(schema.items ? `array of ${typeOf(schema.items)}` : 'array');
    parts.push(bounds(schema.minItems, schema.maxItems, [' item', ' items']));
  } else if (schema.type === 'string') {
    parts.push(schema.format ? `string (${schema.format})` : 'string');
    parts.push(bounds(schema.minLength, schema.maxLength, [' character', ' characters']));
  } else if (schema.type === 'integer' || schema.type === 'number') {
    parts.push(schema.type);
    if (schema.exclusiveMinimum === 0 && !(Math.abs(schema.maximum ?? 0) < UNBOUNDED)) {
      parts.push('more than 0');
    } else {
      parts.push(bounds(schema.minimum, schema.maximum));
    }
  } else if (schema.type) {
    parts.push(schema.type);
  } else {
    parts.push('any JSON value');
  }
  if (schema.default !== undefined && typeof schema.default !== 'object') {
    parts.push(`default ${code(JSON.stringify(schema.default))}`);
  }
  return parts.filter(Boolean).join(', ');
}

// One row per field, nested object fields as dotted paths.
function fieldRows(schema, prefix = '') {
  const required = new Set(schema.required ?? []);
  const rows = [];
  for (const [name, field] of Object.entries(schema.properties ?? {})) {
    const path = `${prefix}${name}`;
    rows.push([
      code(path),
      typeOf(field),
      required.has(name) ? 'yes' : 'no',
      field.description ?? '',
    ]);
    if (field.type === 'object' && field.properties) rows.push(...fieldRows(field, `${path}.`));
  }
  return rows;
}

const INPUT_HEADER = ['Input', 'Type', 'Required', 'Description'];

function inputs(schema) {
  if (schema.anyOf) {
    const variants = schema.anyOf.map((variant) => {
      const [key, field] = Object.entries(variant.properties).find(
        ([, f]) => f.const !== undefined
      );
      return [
        `#### When ${code(key)} is ${code(JSON.stringify(field.const))}`,
        table(INPUT_HEADER, fieldRows(variant)),
      ].join('\n\n');
    });
    return ['The input takes one of these shapes.', ...variants].join('\n\n');
  }
  const rows = fieldRows(schema);
  return rows.length === 0 ? 'No inputs.' : table(INPUT_HEADER, rows);
}

function hintList(annotations) {
  return HINTS.map(([key, label]) => `${label}: ${annotations[key] ? 'yes' : 'no'}`).join('; ');
}

function render(tools) {
  const summary = table(
    ['Tool', 'Title', 'Scopes', ...HINTS.map(([, label]) => label)],
    tools.map((tool) => [
      `[${code(tool.name)}](#${tool.name})`,
      tool.title,
      tool.scopes.map(code).join(', '),
      ...HINTS.map(([key]) => (tool.annotations[key] ? 'yes' : 'no')),
    ])
  );
  const sections = tools.map((tool) =>
    [
      `## ${tool.name}`,
      `**${tool.title}.** ${tool.description}`,
      `- **Scopes:** ${tool.scopes.map(code).join(', ')}\n- **Hints:** ${hintList(tool.annotations)}`,
      '### Inputs',
      inputs(tool.inputSchema),
    ].join('\n\n')
  );
  return (
    [
      '# Tool reference',
      '<!-- Generated by scripts/tool-reference.mjs from tools.json. Do not edit by hand. -->',
      "Every tool the OwlRay MCP server advertises, generated from the server's " +
        '[tool export](tools.json). The export carries the full JSON Schema of every ' +
        'input; nested fields appear here as dotted paths.',
      'A connection can call a tool only with the scopes listed for it. The hints ' +
        'describe what a tool does to your account; they are not enforcement: ' +
        'scopes, ownership, leases and browser confirmation are checked on every call.',
      summary,
      ...sections,
    ].join('\n\n') + '\n'
  );
}

const { tools } = JSON.parse(readFileSync(exportPath, 'utf8'));
const page = render(tools);

if (process.argv.includes('--check')) {
  let current = '';
  try {
    current = readFileSync(pagePath, 'utf8');
  } catch {
    // A missing page is out of date like any other.
  }
  if (current !== page) {
    console.error('docs/reference/tools.md is out of date. Run: pnpm docs:tools');
    process.exit(1);
  }
  console.log('docs/reference/tools.md matches tools.json.');
} else {
  writeFileSync(pagePath, page);
  console.log('Wrote docs/reference/tools.md');
}
