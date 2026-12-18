/*
LEEWAY HEADER — DO NOT REMOVE
REGION: CORE
TAG: LEEWAY.SECURITY.DEFENSIVE.INTAKE.TEST.V1
5WH:
WHAT = Synthetic negative and positive tests for defensive intake.
WHY = Establish bounded source behavior without accessing customer data.
WHO = Creator-authorized LeeWay Standards review contributors.
WHERE = tests/defensive-security-intake.test.mjs
WHEN = 2026-12-17
HOW = Node built-in test runner; no external calls, fixtures only.
LICENSE: Existing repository terms remain unchanged.
*/
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {assessDefensiveEvent, assessDefensiveKnowledge} from '../scripts/validate-defensive-security-intake.mjs';
const scope = {tenantId:'fixture-A',sessionId:'session-A',deviceId:'device-A'};
const event = {...scope,eventId:'evt-1',signal:'INTERNAL_CANARY_ACCESS',artifactSha256:'a'.repeat(64),observedAt:'2026-12-17T00:00:00.000Z'};
const rule = {version:1,sourceId:'fixture',revision:'revision-1',licenseId:'MIT',signal:'ARTIFACT_DRIFT',proposedAction:'REVIEW_REQUIRED'};
const pack = data => { const bytes=Buffer.from(JSON.stringify(data)); return {bytes,pin:{sourceId:'fixture',revision:'revision-1',licenseId:'MIT',artifactSha256:createHash('sha256').update(bytes).digest('hex')}}; };
const evaluate = data => { const {bytes,pin}=pack(data);return assessDefensiveKnowledge(bytes,pin); };
test('scoped observation creates review candidate, not authority',()=>{const r=assessDefensiveEvent(event,scope);assert.equal(r.disposition,'REVIEW_REQUIRED');assert.equal(r.productionAuthorized,false);assert.equal(r.receiptCreated,false);assert.equal(r.actionExecuted,false);assert.match(r.observationSha256,/^[a-f0-9]{64}$/);});
test('stable hash and changed event correlation',()=>{const a=assessDefensiveEvent(event,scope);assert.equal(a.observationSha256,assessDefensiveEvent({...event},scope).observationSha256);assert.notEqual(a.observationSha256,assessDefensiveEvent({...event,eventId:'evt-2'},scope).observationSha256);});
for (const field of ['tenantId','sessionId','deviceId']) test('reject mismatched '+field,()=>assert.equal(assessDefensiveEvent({...event,[field]:'other'},scope).reason,'SCOPE_MISMATCH'));
test('reject missing trusted scope',()=>assert.equal(assessDefensiveEvent(event,null).reason,'SCOPE_REQUIRED'));
test('reject raw data fields',()=>assert.equal(assessDefensiveEvent({...event,rawPayload:'synthetic'},scope).reason,'INVALID_EVENT'));
test('reject unknown signal',()=>assert.equal(assessDefensiveEvent({...event,signal:'UNRECOGNIZED'},scope).reason,'INVALID_EVENT'));
test('reject invalid hash',()=>assert.equal(assessDefensiveEvent({...event,artifactSha256:'bad'},scope).reason,'INVALID_EVENT'));
test('reject impossible timestamp',()=>assert.equal(assessDefensiveEvent({...event,observedAt:'2026-02-31T00:00:00.000Z'},scope).reason,'INVALID_EVENT'));
test('negative spyware result is not clean',()=>assert.equal(assessDefensiveEvent({...event,signal:'NO_KNOWN_INDICATOR'},scope).disposition,'NO_MATCH_UNVERIFIED'));
test('result does not disclose raw scope identifiers',()=>{const r=JSON.stringify(assessDefensiveEvent(event,scope));for(const value of Object.values(scope))assert.ok(!r.includes(value));});
test('pinned declarative rule requires independent review',()=>{const r=evaluate(rule);assert.equal(r.disposition,'VERITAS_REVIEW_REQUIRED');assert.equal(r.learningAdmitted,false);assert.equal(r.productionAuthorized,false);});
test('reject unapproved pin',()=>{const {bytes}=pack(rule);assert.equal(assessDefensiveKnowledge(bytes,null).reason,'APPROVED_PIN_REQUIRED');});
test('reject changed bytes',()=>{const {bytes,pin}=pack(rule);assert.equal(assessDefensiveKnowledge(Buffer.concat([bytes,Buffer.from(' ')]),pin).reason,'ARTIFACT_HASH_MISMATCH');});
test('reject nondeclarative payload',()=>assert.equal(evaluate({...rule,script:'fixture'}).reason,'INVALID_DEFENSIVE_RULE'));
test('reject automatic action',()=>assert.equal(evaluate({...rule,proposedAction:'AUTO_EXECUTE'}).reason,'INVALID_DEFENSIVE_RULE'));
test('reject missing license binding',()=>assert.equal(evaluate({...rule,licenseId:'other'}).reason,'INVALID_DEFENSIVE_RULE'));
test('reject large artifact',()=>assert.equal(assessDefensiveKnowledge(Buffer.alloc(16385),{}).reason,'INVALID_ARTIFACT_SIZE'));
test('reject non-JSON even with hash pin',()=>{const {pin}=pack(rule);const bytes=Buffer.from('not JSON');pin.artifactSha256=createHash('sha256').update(bytes).digest('hex');assert.equal(assessDefensiveKnowledge(bytes,pin).reason,'INVALID_JSON');});
