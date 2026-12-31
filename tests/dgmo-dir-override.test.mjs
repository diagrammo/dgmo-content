// DGMO_DIR (#3655): the guidance-projection check reads a NAMED dgmo checkout.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const SCRIPT = new URL('../scripts/project-guidance-to-reference.mjs', import.meta.url).pathname;
const run = (dgmoDir) =>
  spawnSync(process.execPath, [SCRIPT, '--check'], { encoding: 'utf8', env: { ...process.env, DGMO_DIR: dgmoDir } });

test('DGMO_DIR without a language reference fails instead of skipping', () => {
  const r = run(mkdtempSync(join(tmpdir(), 'dgmo-dir-')));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /DGMO_DIR=.*refusing to skip/);
});

test('DGMO_DIR is read: a reference with no TIPS blocks is checked, not skipped', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dgmo-dir-'));
  mkdirSync(join(dir, 'docs'));
  writeFileSync(join(dir, 'docs/language-reference.md'), '# empty\n');
  const r = run(dir);
  assert.doesNotMatch(r.stdout, /skipping/);
});
