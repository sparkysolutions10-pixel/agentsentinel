# Security Policy

## Reporting a Vulnerability

Please report security vulnerabilities privately rather than opening a public GitHub issue.

- **Email:** sparkysolutions10@gmail.com
- **Subject prefix:** `[SECURITY] AgentSentinel Vulnerability Report`
- **Response target:** Acknowledgment within 48 hours and triage update within 7 business days.

Please include reproduction steps, affected component paths (for example `src/web3/` or `src/mcp/`), and potential impact so we can validate and patch quickly.

## Supported Scope

Security fixes apply to the latest `main` branch release under `@sparkysolutions/agentsentinel`, including:
- Core policy engine and AST circuit-breaker rules (`src/core/`, `src/rules/`)
- Stellar / Soroban guardrails (`src/web3/`)
- Prompt armor and secret scrubbers (`src/armor/`, `src/secrets/`)
- Local and SSE MCP server endpoints (`src/mcp/`)
