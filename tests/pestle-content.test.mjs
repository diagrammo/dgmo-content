// The pestle chart type's content (#2839, slice dgmo-content): the registry
// entity, its examples, the guide page and the neighbours that point at it.
//
// The facts below are read off dgmo's pestle parser and the workspace spec,
// §46 PESTLE Analysis (verified against dgmo e0b81aae src/pestle/parser.ts and
// src/pestle/diagnostics.ts, 2026-12-22). Node built-ins only and no sibling
// read, like guide-content.test.mjs, so a documentation slice can prove itself
// against it with nothing installed.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const registry = JSON.parse(read('registry.json'));
const GUIDE = 'guide/chart-pestle.md';

const SECTIONS = [
  ['political', 'Political', 'purple'],
  ['economic', 'Economic', 'blue'],
  ['social', 'Social', 'orange'],
  ['technological', 'Technological', 'cyan'],
  ['legal', 'Legal', 'yellow'],
  ['environmental', 'Environmental', 'green'],
  ['ethical', 'Ethical', 'teal'],
  ['demographic', 'Demographic', 'red'],
];

const CODES = [
  'E_PESTLE_NO_SECTIONS',
  'E_PESTLE_UNKNOWN_SECTION',
  'E_PESTLE_DUPLICATE_SECTION',
  'E_PESTLE_ORPHAN_FACTOR',
  'E_PESTLE_TOO_DEEP',
  'W_PESTLE_BAD_VALUE',
  'W_PESTLE_UNKNOWN_VIEW',
  'W_PESTLE_EMPTY_SECTION',
  'W_PESTLE_ALL_HIGH',
  'W_PESTLE_LOW_SCORE',
];

/** The body of one `## Heading` section of a markdown page. */
const section = (md, heading) => {
  const start = md.indexOf(`\n## ${heading}\n`);
  if (start < 0) return '';
  const rest = md.slice(start + heading.length + 5);
  const end = rest.search(/\n## /);
  return end < 0 ? rest : rest.slice(0, end);
};

test('the registry lists pestle as a business framework type', () => {
  const e = registry.entities.find((x) => x.id === 'pestle');
  assert.ok(e, 'no pestle entity in registry.json');
  assert.equal(e.kind, 'type');
  assert.equal(e.family, 'business');
  assert.deepEqual(e.intent, ['concept-framework']);
  assert.ok(e.description, 'pestle has no description');
  assert.ok(e.keywords.some((k) => k.text === 'pestle' && k.kind === 'trigger'));
  assert.match(e.guidance, /impact:/);
});

test('every pestle example exists, opens with `pestle`, and one is the marquee primary', () => {
  const exs = registry.examples.filter((x) => x.entity === 'pestle');
  assert.ok(exs.length >= 3, `pestle has ${exs.length} examples, expected 3 or more`);
  for (const x of exs) {
    assert.ok(x.file.startsWith('examples/pestle/'), x.file);
    assert.ok(existsSync(join(ROOT, x.file)), `${x.file} is missing`);
    assert.match(read(x.file), /^pestle /, `${x.file} does not open with pestle`);
  }
  const primary = exs.filter((x) => x.isPrimary);
  assert.equal(primary.length, 1);
  assert.equal(primary[0].status, 'marquee');
});

test('the examples show PEST, PESTLE and STEEPLED', () => {
  const sectionsOf = (file) =>
    new Set(
      read(file)
        .split('\n')
        .map((l) => l.match(/^([a-z]+)\b/)?.[1])
        .filter((w) => SECTIONS.some(([k]) => k === w)),
    );
  assert.equal(sectionsOf('examples/pestle/pestle-pest.dgmo').size, 4);
  assert.equal(sectionsOf('examples/pestle/pestle.dgmo').size, 6);
  assert.equal(sectionsOf('examples/pestle/pestle-steepled.dgmo').size, 8);
});

test('the guide page is projected into guide/registry.json', () => {
  const guide = JSON.parse(read('guide/registry.json'));
  const page = guide.pages.find((p) => p.slug === 'chart-pestle');
  assert.ok(page, 'no chart-pestle page in guide/registry.json');
  assert.equal(page.file, 'chart-pestle.md');
  assert.equal(page.group, 'business');
});

test('the guide names every section with its default label and colour', () => {
  const md = read(GUIDE);
  for (const [kw, label, color] of SECTIONS) {
    assert.ok(md.includes(`| \`${kw}\` | ${label} | ${color} |`), `${kw} row missing or wrong`);
  }
});

test('the guide lists every metadata key and value the parser takes', () => {
  const md = read(GUIDE);
  for (const row of [
    '| `impact:` | `low`, `medium`, `high`, or `1`, `2`, `3` |',
    '| `likely:` | `low`, `medium`, `high`, or `1`, `2`, `3` |',
    '| `when:` | `now`, `1-3y`, `3-5y` |',
    '| `trend:` | `new`, `up`, `down`, `stable` |',
  ]) {
    assert.ok(md.includes(row), `missing: ${row}`);
  }
  assert.ok(md.includes('impact × likely'));
});

test('the guide names each acronym with its section set', () => {
  const table = section(read(GUIDE), 'Which sections, which acronym');
  for (const a of ['PEST', 'STEEP', 'PESTLE', 'STEEPLE', 'STEEPLED']) {
    assert.ok(table.includes(`| ${a} |`), `${a} row missing`);
  }
});

test('the guide lists every pestle diagnostic code', () => {
  const table = section(read(GUIDE), 'Validation');
  for (const code of CODES) assert.ok(table.includes(`\`${code}\``), `${code} missing`);
});

test('the guide offers only the options pestle takes', () => {
  const table = section(read(GUIDE), 'Directives');
  // The fill family is a pestle option since #3452 (decision #97).
  for (const opt of ['`view: grid`', '`no-title`', '`palette`', '`fill-solid`']) assert.ok(table.includes(opt), opt);
  for (const not of ['no-legend', 'active-tag']) {
    assert.ok(!table.includes(`| \`${not}\``), `${not} is not a pestle option`);
  }
});

test('swot and kanban send a PESTLE reader to the pestle guide', () => {
  for (const g of ['guide/chart-swot.md', 'guide/chart-kanban.md']) {
    assert.ok(section(read(g), 'When to use').includes('](chart-pestle.md)'), g);
  }
});

test('the all-chart-types showcase embeds the pestle example', () => {
  assert.ok(read('examples/all-chart-types.src.md').includes('![[pestle/pestle.dgmo]]'));
});
