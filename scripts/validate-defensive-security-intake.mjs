/*
LEEWAY HEADER — DO NOT REMOVE
REGION: CORE
TAG: LEEWAY.SECURITY.DEFENSIVE.INTAKE.V1
5WH:
WHAT = Validate defensive knowledge and scoped security observations.
WHY = Prevent unapproved learning, cross-tenant events and unsafe automatic enforcement.
WHO = Creator-authorized LeeWay Standards review contributors.
WHERE = scripts/validate-defensive-security-intake.mjs
WHEN = 2026-12-17
HOW = Deterministic data-only validation; no external calls or operational authority.
LICENSE: Existing repository terms remain unchanged.
*/
import { createHash } from 'node:crypto';

const signals = new Set([
  'PROMPT_INJECTION', 'TOOL_SCOPE_MISMATCH', 'ARTIFACT_DRIFT',
  'MEMORY_INTEGRITY_MISMATCH', 'KNOWN_SPYWARE_INDICATOR',
  'ANOMALOUS_DEVICE_ACTIVITY', 'UNAUTHORIZED_MUTATION',
  'SUSPICIOUS_FILE_ACTIVITY', 'INTERNAL_CANARY_ACCESS',
  'SUSPECTED_DATA_EXPOSURE', 'NO_KNOWN_INDICATOR'
]);
const id = value => typeof value === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(value);
const sha = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const exact = (obj, keys) => obj !== null && typeof obj === 'object' &&
  !Array.isArray(obj) && Object.keys(obj).length === keys.length &&
  keys.every(key => Object.hasOwn(obj, key));
const deny = reason => Object.freeze({ status:'CANDIDATE', disposition:'REJECT_INPUT', reason, productionAuthorized:false });
const safe = value => Object.freeze({...value, status:'CANDIDATE', productionAuthorized:false});

// The scope MUST be constructed by the existing authenticated Runtime adapter;
// neither this function nor an event payload authenticates a user or device.
export function assessDefensiveEvent(event, scope) {
  if (!exact(scope, ['tenantId','sessionId','deviceId']) ||
      ![scope.tenantId,scope.sessionId,scope.deviceId].every(id)) return deny('SCOPE_REQUIRED');
  if (!exact(event, ['tenantId','sessionId','deviceId','eventId','signal','artifactSha256','observedAt']) ||
      ![event.tenantId,event.sessionId,event.deviceId,event.eventId].every(id) ||
      !signals.has(event.signal) || !sha(event.artifactSha256) ||
      typeof event.observedAt !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(event.observedAt) ||
      !Number.isFinite(Date.parse(event.observedAt)) ||
      new Date(event.observedAt).toISOString() !== event.observedAt) return deny('INVALID_EVENT');
  if (event.tenantId !== scope.tenantId || event.sessionId !== scope.sessionId ||
      event.deviceId !== scope.deviceId) return deny('SCOPE_MISMATCH');
  // Hash a fixed, versioned projection; this is not a signature or receipt.
  const projection = ['LW-SEC-OBS-V1', event.tenantId,event.sessionId,event.deviceId,
    event.eventId,event.signal,event.artifactSha256,event.observedAt];
  const observationSha256 = hash(JSON.stringify(projection));
  return safe({
    disposition:event.signal === 'NO_KNOWN_INDICATOR' ? 'NO_MATCH_UNVERIFIED' : 'REVIEW_REQUIRED',
    signal:event.signal, observationSha256,
    // Identifiers and raw inputs remain with the protected custodian.
    receiptCreated:false, actionExecuted:false
  });
}

// approvedPin must be supplied from an existing owner-controlled source registry,
// never from an untrusted manifest. The byte buffer must not be executed.
export function assessDefensiveKnowledge(bytes, approvedPin) {
  if (!Buffer.isBuffer(bytes) || bytes.length === 0 || bytes.length > 16384)
    return deny('INVALID_ARTIFACT_SIZE');
  if (!exact(approvedPin, ['artifactSha256','sourceId','revision','licenseId']) ||
      !sha(approvedPin.artifactSha256) ||
      ![approvedPin.sourceId,approvedPin.revision,approvedPin.licenseId].every(id))
    return deny('APPROVED_PIN_REQUIRED');
  if (hash(bytes) !== approvedPin.artifactSha256) return deny('ARTIFACT_HASH_MISMATCH');
  let data;
  try { data = JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)); }
  catch { return deny('INVALID_JSON'); }
  if (!exact(data, ['version','sourceId','revision','licenseId','signal','proposedAction']) ||
      data.version !== 1 || data.sourceId !== approvedPin.sourceId ||
      data.revision !== approvedPin.revision || data.licenseId !== approvedPin.licenseId ||
      !signals.has(data.signal) || data.signal === 'NO_KNOWN_INDICATOR' ||
      data.proposedAction !== 'REVIEW_REQUIRED') return deny('INVALID_DEFENSIVE_RULE');
  return safe({ disposition:'VERITAS_REVIEW_REQUIRED', artifactSha256:approvedPin.artifactSha256,
    signal:data.signal, learningAdmitted:false, actionExecuted:false });
}
