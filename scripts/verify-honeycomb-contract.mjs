/*
LEEWAY HEADER — DO NOT REMOVE

REGION: LEEWAY.HONEYCOMB.GOVERNANCE
TAG: LEEWAY.HONEYCOMB.VERIFY_CONTRACT.MAIN
DISCOVERY_PIPELINE: Voice → Intent → Location → Vertical → Ranking → Render

5WH:
WHAT = Validate a project's binding to the canonical LeeWay Honeycomb authority chain.
WHY = Prevent applications from silently substituting governance, Formula, storage, or receipt authorities.
WHO = Creator, 4citeB4U, and authenticated LeeWay automation.
WHERE = scripts/verify-honeycomb-contract.mjs.
WHEN = 2026-11-28.
HOW = Parse a committed JSON manifest and fail closed on identity or storage-contract drift.
LICENSE = Existing repository license terms remain unchanged.
*/

import fs from 'node:fs/promises';
import path from 'node:path';

const expected = {
  schema: 'leeway.honeycomb.project.v1',
  owner: '4citeB4U',
  standards: '4citeB4U/LeeWay-Standards',
  workflow: '4citeB4U/LeeWay-Standards/.github/workflows/leeway-honeycomb-admission.yml@main',
  formula: '4citeB4U/Leeway-formula-live',
  runtime: '4citeB4U/Leeway-Runtime-Fabric',
  continuum: '4citeB4U/LeeWay-Continuum',
  receipts: '4citeB4U/Receipt-Authority',
  source: 'GITHUB_REPOSITORY',
  durableState: 'LEEWAY_CONTINUUM',
  derivatives: 'HASH_BOUND_FORMULA_DERIVATIVES_ONLY',
};

function argument(name, fallback) {
  const position = process.argv.indexOf(name);
  return position >= 0 && process.argv[position + 1] ? process.argv[position + 1] : fallback;
}

function assertEqual(actual, wanted, label, failures) {
  if (actual !== wanted) failures.push(`${label}: expected ${wanted}, received ${String(actual)}`);
}

async function main() {
  const manifestPath = path.resolve(argument('--manifest', 'leeway-honeycomb.json'));
  const body = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  const failures = [];

  assertEqual(body.schema, expected.schema, 'schema', failures);
  if (typeof body.projectId !== 'string' || body.projectId.trim().length === 0) failures.push('projectId: required non-empty string');
  if (!['observe', 'enforce'].includes(body.governanceMode)) failures.push('governanceMode: must be observe or enforce');
  assertEqual(body.authority?.centralOwner, expected.owner, 'authority.centralOwner', failures);
  assertEqual(body.authority?.standardsRepository, expected.standards, 'authority.standardsRepository', failures);
  assertEqual(body.authority?.admissionWorkflow, expected.workflow, 'authority.admissionWorkflow', failures);
  assertEqual(body.canonicalBindings?.formula, expected.formula, 'canonicalBindings.formula', failures);
  assertEqual(body.canonicalBindings?.runtimeFabric, expected.runtime, 'canonicalBindings.runtimeFabric', failures);
  assertEqual(body.canonicalBindings?.continuum, expected.continuum, 'canonicalBindings.continuum', failures);
  assertEqual(body.canonicalBindings?.receiptAuthority, expected.receipts, 'canonicalBindings.receiptAuthority', failures);
  assertEqual(body.storage?.sourceSystem, expected.source, 'storage.sourceSystem', failures);
  assertEqual(body.storage?.durableStateSystem, expected.durableState, 'storage.durableStateSystem', failures);
  assertEqual(body.storage?.derivedArtifacts, expected.derivatives, 'storage.derivedArtifacts', failures);

  const result = { manifestPath, projectId: body.projectId, governanceMode: body.governanceMode, passed: failures.length === 0, failures };
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  if (failures.length > 0) process.exit(1);
}

main().catch((error) => {
  process.stderr.write(`${error.message}\n`);
  process.exit(1);
});
