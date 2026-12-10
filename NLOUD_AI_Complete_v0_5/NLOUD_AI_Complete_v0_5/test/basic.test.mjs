import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
test('project identity is NLOUD', async () => {
  const data = JSON.parse(await readFile(path.join(root, 'config/identity.json'), 'utf8'));
  assert.equal(data.name, 'NLOUD');
});
test('eight project rules exist', async () => {
  const data = JSON.parse(await readFile(path.join(root, 'config/rules.json'), 'utf8'));
  assert.equal(data.rules.length, 8);
});
