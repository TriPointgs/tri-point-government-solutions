import test from 'node:test';
import assert from 'node:assert/strict';
test('Engineering HQ intentional CI repair drill - NEVER MERGE', () => {
  assert.fail('HQ_CI_REPAIR_CANARY_EXPECTED_FAILURE');
});
