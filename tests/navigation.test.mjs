import test from 'node:test';
import assert from 'node:assert/strict';
import { readPage, pages } from '../src/navigation.ts';

test('Every app screen can be restored from its URL', () => {
  for (const page of pages) assert.equal(readPage(`#${page}`), page);
  assert.equal(readPage(''), 'home');
  assert.equal(readPage('#unknown'), 'home');
});
