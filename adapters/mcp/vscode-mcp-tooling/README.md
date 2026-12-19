<!--
LEEWAY HEADER — DO NOT REMOVE
REGION: LEEWAY.ADAPTERS.MCP
TAG: LEEWAY.ADAPTERS.MCP.VSCODE_TOOLING.README
DISCOVERY_PIPELINE: Voice → Intent → Location → Vertical → Ranking → Render
5WH:
WHAT = MCP tooling documentation for Agent Lee OS and vscode-mcp-tooling.
WHY = Explain local tooling keys, commands, and optional HTTP bridge usage.
WHO = LeeWay Standards
WHERE = adapters/mcp/vscode-mcp-tooling/README.md
WHEN = 2026-12-18 metadata correction; not original authorship
HOW = Markdown setup notes and command reference for local MCP tooling.
FILE: vscode-mcp-tooling/README.md
PURPOSE: MCP Tooling documentation for Agent Lee OS
SECURITY: LEEWAY-CORE-2026 compliant
PERFORMANCE: Sovereign MCP integration; optimized for sovereign agentic MCP tooling
DISCOVERY: Part of Agent Lee OS documentation; part of Agent Lee OS compliance pipeline
LICENSE: Existing repository terms; no new license asserted
-->

# VS Code MCP Tooling

VS Code MCP Tooling (C:\Tools\vscode-mcp-tooling)

Keys:

- stored in: C:\Tools\.env.local
- loaded at runtime by: src/dotenv.js

Run:
cd C:\Tools\vscode-mcp-tooling
node src/tool.js testsprite
node src/tool.js playwright
node src/tool.js insforge
node src/tool.js stitch

Optional local HTTP bridge:
node src/bridge.js
POST <http://127.0.0.1:3737/run/testsprite>


<!-- LEEWAY UNIVERSAL FORMULA GOVERNANCE BEGIN -->

# LeeWay Universal Formula Governance

Authority: Creator and LeeWay Standards.
Formula identity: LEEWAY-FORMULA-v1.0.

The canonical LeeWay Formula is mandatory throughout
the entire LeeWay ecosystem.

Every current and future application, capability,
agent, worker, employee, model, provider, adapter,
automation and integration inherits this requirement.

All applicable interactions, responses, decisions,
actions, revisions, executions, computations, model
inferences, resource allocations, information transfers,
memory operations, storage operations and deployments
must consume the canonical Formula through their
authorized and qualified domain contracts.

Formula availability, documentation, configuration,
health and historical results do not constitute actual
Formula consumption for a new operation.

Recover relevant authorized memory before substantive
work. Preserve identity, provenance, Formula integrity,
authorization, original receipts and verified learning.

Never invent observations, adapter mappings, mathematical
results, execution evidence or independent verification.

No application may bypass applicable Formula governance
by dispatching directly to a provider.

Every new application and capability must demonstrate
applicable Formula consumption before production admission.

Preserve the existing authority hierarchy:

Creator > Standards > Root of Trust > Runtime Fabric >
Agent Lee > Harness > Formula > skills/models/tools >
execution > Veritas > Receipt Authority > Learning Ledger.

Execute the complete engineering loop:

INVESTIGATE > DIAGNOSE > PLAN > IMPLEMENT > TEST >
VALIDATE > REPAIR > RETEST > VERIFY > EVIDENCE >
CHECKPOINT > CONTINUE.

Documentation compliance does not establish executable
enforcement or production admission.

<!-- LEEWAY UNIVERSAL FORMULA GOVERNANCE END -->
