<!--
LEEWAY HEADER — DO NOT REMOVE

REGION: LEEWAY.HONEYCOMB.GOVERNANCE
TAG: LEEWAY.HONEYCOMB.CONTRACT.MAIN
DISCOVERY_PIPELINE: Voice → Intent → Location → Vertical → Ranking → Render

5WH:
WHAT = Define the shared governance and evidence contract for LeeWay repositories.
WHY = Allow projects to remain independent workspaces while retaining one canonical authority chain.
WHO = Creator, 4citeB4U, and authenticated LeeWay project collaborators.
WHERE = governance/honeycomb/LEEWAY-HONEYCOMB-CONTRACT.md.
WHEN = 2026-11-28.
HOW = Require a versioned manifest and reusable admission workflow in every participating repository.
LICENSE = Existing repository license terms remain unchanged.
-->

# LeeWay Honeycomb Contract

Each participating repository is an independent project cell. `4citeB4U` remains
the central source owner; a cell never becomes an alternative authority merely
because it builds an application.

## Shared authority chain

```text
4citeB4U source ownership
  → LeeWay-Standards admission workflow
  → Formula decision binding
  → Runtime Fabric authorization
  → Continuum durable state
  → Receipt Authority and independent verification evidence
```

Every cell commits `leeway-honeycomb.json` and calls the reusable workflow in
this repository. The manifest binds the project to the canonical source
identities, while allowing its application code and platform adapters to stay
local to that project.

## Storage and condensation rule

Git repositories contain source, configuration, signed releases, and evidence
references. GitHub Actions artifacts are temporary build/qualification
artifacts. Neither is a replacement for LeeWay Continuum durable state.

Formula-driven condensation is derived data only. It must retain the exact
source-content hash, Formula identity/version, result hash, receipt reference,
and retention policy. It must never overwrite original source, evidence, or a
device record merely to reduce storage.

## Enforcement modes

- `observe`: validates the authority chain and reports file-governance drift.
- `enforce`: requires the canonical file-governance check to pass before the
  calling workflow succeeds.

Existing projects begin at the measured mode recorded in their manifest. New
applications should start at `enforce` after their source has been admitted.
Mode labels do not substitute for Formula evaluation, Runtime authorization,
physical execution, receipt issuance, or independent verification.
