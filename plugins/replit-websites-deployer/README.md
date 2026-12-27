<h1><img src="../../docs/logos/replit-websites-deployer.png" width="64" height="64" alt=""> Replit Websites Deployer</h1>

**Catalog #21 · Developer tools · Documentation-only profile**

Plan migration of an authorized Replit website to suitable hosting while preserving dependencies and environment configuration.

**Created by Fazel Esmaeilzadeh · FEZI Studio**

[Agent Skill](SKILL.md) · [Installation](../../handbook/installation.md) · [MCP tools](../../handbook/mcp.md)

## Intended workflows

1. Audit runtime and build instructions.

2. Check environment variable requirements.

3. Prepare target host configuration.

4. Test deployment and rollback.

## What the public materials contain

This page documents the intended product scope. The shared skill collection provides reusable instructions; it does not establish a deployed service, a standalone executable, or a tested connector for this profile.

- [Download logo](../../docs/logos/replit-websites-deployer.png)

- [Download the shared 3,675-skill archive](../../docs/downloads/fezi-skills-3675.zip)

## Setup and verification

Before trying an integration, check the actual source package, runtime requirements, license, permitted provider access, and documented installation instructions. Use an isolated test project, keep credentials outside source control, and review external changes before publishing. No independent live runtime is claimed.

## Example request

> My Node app on Replit stores images in a local uploads folder. Show what I should change before moving to a host with temporary storage.

## MCP skill lookup

Start the [shared local MCP server](../../mcp/README.md), then run this command to find reference skills for this project.

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"replit-websites-deployer","limit":5}}}'
```

[Browse the project catalog](../../README.md) · [Join FEZI Studio on Telegram](https://t.me/FeziStudio)

## Maintainer

Created by FEZI Studio · [fzi.app](https://fzi.app) · [Persian Dark Horse](https://persianDarkhorse.com)
