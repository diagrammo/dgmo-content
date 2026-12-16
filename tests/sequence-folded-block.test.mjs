// The sequence example with a folded block (#3020, slice 6 of #2959): a `loop`
// carrying the trailing `collapsed` flag beside an open `if … else` block.
//
// Node built-ins only, like the rest of this suite: it pins the file, the fold
// and its registry row. Whether it parses cleanly is checked by a consumer's
// `validate:dgmo` (see CLAUDE.md).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILE = 'examples/sequence/sequence-folded-block.dgmo';
const registry = JSON.parse(readFileSync(join(ROOT, 'registry.json'), 'utf8'));

test('the example sits among the sequence examples', () => {
  assert.ok(existsSync(join(ROOT, FILE)), `${FILE} is missing`);
});

test('it folds the loop and leaves the if … else open', () => {
  const lines = readFileSync(join(ROOT, FILE), 'utf8').split('\n');
  assert.ok(lines.includes('loop retry up to 3x with backoff collapsed'));
  assert.ok(lines.includes('if stranger answers'));
  assert.ok(lines.includes('else'));
});

// A dgmo release without the block fold draws `collapsed` as label text, so the
// example must stay off the surfaces that draw with the published package.
test('the registry lists it as a secondary draft for the docs', () => {
  const row = registry.examples.find((e) => e.file === FILE);
  assert.ok(row, `no registry example points at ${FILE}`);
  assert.equal(row.entity, 'sequence');
  assert.equal(row.isPrimary, false);
  assert.equal(row.status, 'draft');
  assert.deepEqual(row.placements, [{ surface: 'docs', role: 'docs' }]);
});
