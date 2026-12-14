import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cleanSummary, toGroups } from './groups.js'

test('groups commit subjects with slash-separated subsystems', () => {
  const summary = 'internal/child_process: fix process handling'
  assert.equal(toGroups(summary), 'internal/child_process')
  assert.equal(cleanSummary(summary), 'fix process handling')
})
