/*
LEEWAY HEADER - DO NOT REMOVE
DISCOVERY_PIPELINE: Voice → Intent → Location → Vertical → Ranking → Render
REGION: TESTS.GOVERNANCE.MINING
TAG: LEEWAY.TESTS.GOVERNANCE.MINING.HYBRID.V1
5WH:
WHAT = Automated tests for the Mining-only hybrid acceleration amendment
WHY = Verify LeeWay GPU primacy, 80/20 scheduling, scope and authority-transfer denials
WHO = LeeWay Standards / Leonard Lee
WHERE = tests/leeway-mining-hybrid-amendment.test.mjs
WHEN = 2026-12-12
HOW = Reads the machine-readable amendment and asserts its governing invariants
LICENSE: Existing LeeWay Standards repository terms remain unchanged
*/

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const testDir = path.dirname(fileURLToPath(import.meta.url));
const standardsDir = path.resolve(testDir, '..', 'standards');

test('Mining hybrid amendment preserves LeeWay GPU and Mining-only scope', () => {
  const amendment = JSON.parse(
    fs.readFileSync(path.join(standardsDir, 'leeeway-mining-hybrid-amendment.v1.json'), 'utf8')
  );

  assert.equal(amendment.schemaVersion, 'leeway.mining.hybrid-amendment.v1');
  assert.equal(amendment.scope, 'LEEWAY_MINING_COMPANY');
  assert.equal(amendment.leeWayGpu.ecosystemDefault, 'LEEWAY_GPU_ONLY');
  assert.equal(amendment.leeWayGpu.minimumScheduledSharePercent, 80);
  assert.equal(amendment.optionalPhysicalGpu.maximumScheduledSharePercent, 20);
  assert.equal(amendment.optionalPhysicalGpu.accountingUnit, 'ELIGIBLE_SCHEDULED_WORK_SLICE');
  assert.equal(amendment.optionalPhysicalGpu.noThroughputClaim, true);
});

test('Mining amendment requires admission and forbids authority transfer', () => {
  const amendment = JSON.parse(
    fs.readFileSync(path.join(standardsDir, 'leeeway-mining-hybrid-amendment.v1.json'), 'utf8')
  );

  for (const requirement of [
    'AUTHENTICATED_DEVICE_IDENTITY',
    'VALID_RESOURCE_PERMISSION',
    'MINING_SECURITY_CLASSIFICATION',
    'MINING_ISOLATION_DEMONSTRATED',
    'ORIGINAL_RUNTIME_ADMISSION',
  ]) {
    assert.ok(amendment.admissionRequirements.includes(requirement));
  }

  assert.ok(amendment.disallowedAuthority.includes('MODIFY_GOLDEN_FORMULA'));
  assert.ok(amendment.disallowedAuthority.includes('SIGN_BITCOIN'));
  assert.ok(amendment.disallowedAuthority.includes('ISSUE_VERITAS_DECISION'));
  assert.equal(amendment.productionStatus, 'NOT_ADMITTED');
});
