<h1><img src="../../docs/logos/fezi-cloudflare-manager.png" width="64" height="64" alt=""> FEZI Cloudflare Manager</h1>

**Catalog #09 · Developer tools · Documentation-only profile**

Document Cloudflare DNS, Workers, domains and deployment workflows with least-privilege configuration and rollback.

**Created by Fazel Esmaeilzadeh · FEZI Studio**

[Agent Skill](SKILL.md) · [Installation](../../handbook/installation.md) · [MCP tools](../../handbook/mcp.md)

## Intended workflows

1. Inventory authorized zones and projects.

2. Inspect DNS records and worker configuration.

3. Prepare reviewed changes.

4. Verify deployment and rollback readiness.

## What the public materials contain

This page documents the intended product scope. The shared skill collection provides reusable instructions; it does not establish a deployed service, a standalone executable, or a tested connector for this profile.

- [Download logo](../../docs/logos/fezi-cloudflare-manager.png)

- [Download the shared 3,675-skill archive](../../docs/downloads/fezi-skills-3675.zip)

## Setup and verification

Before trying an integration, check the actual source package, runtime requirements, license, permitted provider access, and documented installation instructions. Use an isolated test project, keep credentials outside source control, and review external changes before publishing. No independent live runtime is claimed.

## Example request

> My www.example.org has both an A and a CNAME record. Explain the conflict and draft a change, verification, and rollback plan.

## MCP skill lookup

Start the [shared local MCP server](../../mcp/README.md), then run this command to find reference skills for this project.

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-cloudflare-manager","limit":5}}}'
```

[Browse the project catalog](../../README.md) · [Join FEZI Studio on Telegram](https://t.me/FeziStudio)

## Maintainer

Created by FEZI Studio · [fzi.app](https://fzi.app) · [Persian Dark Horse](https://persianDarkhorse.com)

## Reviewed download

[Reviewed source package v1.0.1](../../docs/downloads/plugins/fezi-cloudflare-manager.zip) — MIT. Local MCP bridge. Real Cloudflare actions require user-supplied credentials and permission; no external calls tested. 5 Node mock tests passed.

SHA-256: `33b4f37e973681ef24d4a43c6fde1f64dfad5903b13bcf9cd94a66e88bb3ce51`
