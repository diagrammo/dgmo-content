// The sequence example "Show a proposed change" (#3040, slice 4 of #2964):
// a diff drawn with tag treatments — the "replacing Fraud with Risk" diff from
// diagrammo-ecosystem-docs mockups/2026-12-11-sequence-legend-actions.md.
//
// Node built-ins only, like the rest of this suite: it pins the file, its
// title, the treatments it shows and its registry row. Whether it parses
// cleanly is checked by a consumer's `validate:dgmo` (see CLAUDE.md).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILE = 'examples/sequence/sequence-proposed-change.dgmo';
const registry = JSON.parse(readFileSync(join(ROOT, 'registry.json'), 'utf8'));

test('the example sits among the sequence examples', () => {
  assert.ok(existsSync(join(ROOT, FILE)), `${FILE} is missing`);
});

test('it is titled "Show a proposed change"', () => {
  const first = readFileSync(join(ROOT, FILE), 'utf8').split('\n')[0];
  assert.equal(first, 'sequence Show a proposed change');
});

test('it draws the diff with tag treatments on the active Change group', () => {
  const lines = readFileSync(join(ROOT, FILE), 'utf8')
    .split('\n')
    .map((l) => l.trim());
  for (const line of [
    'tag Change as ch',
    'Same gray',
    'Added bold green',
    'Removed struck faded red',
    'active-tag Change',
    'User -checkout-> Shop ch: Same',
    'Shop -score-> Risk ch: Added',
    'Shop -check-> Fraud ch: Removed',
  ]) {
    assert.ok(lines.includes(line), `missing line: ${line}`);
  }
});

test('the registry lists it as a sequence tags example', () => {
  const row = registry.examples.find((e) => e.file === FILE);
  assert.ok(row, `no registry example points at ${FILE}`);
  assert.equal(row.entity, 'sequence-tags');
  const entity = registry.entities.find((e) => e.id === row.entity);
  assert.equal(entity?.base ?? entity?.id, 'sequence');
});
