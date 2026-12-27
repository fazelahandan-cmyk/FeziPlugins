<h1><img src="../../docs/logos/fezi-plugins.png" width="64" height="64" alt=""> FEZI Plugins</h1>

**Catalog #16 · Developer tools · Documentation-only profile**

Provide a browsable, accurate index of FEZI plugin documentation, assets and reusable skills.

**Created by Fazel Esmaeilzadeh · FEZI Studio**

[Agent Skill](SKILL.md) · [Installation](../../handbook/installation.md) · [MCP tools](../../handbook/mcp.md)

## Intended workflows

1. Find a matching tool.

2. Review scope and prerequisites.

3. Download available documentation or assets.

4. Verify runtime status before connection.

## What the public materials contain

This page documents the intended product scope. The shared skill collection provides reusable instructions; it does not establish a deployed service, a standalone executable, or a tested connector for this profile.

- [Download logo](../../docs/logos/fezi-plugins.png)

- [Download the shared 3,675-skill archive](../../docs/downloads/fezi-skills-3675.zip)

## Setup and verification

Before trying an integration, check the actual source package, runtime requirements, license, permitted provider access, and documented installation instructions. Use an isolated test project, keep credentials outside source control, and review external changes before publishing. No independent live runtime is claimed.

## Example request

> Compare my two plugin packages, one with a PDF and one with a SKILL.md. Tell me what each contains and what evidence would establish a live connection.

## MCP skill lookup

Start the [shared local MCP server](../../mcp/README.md), then run this command to find reference skills for this project.

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-plugins","limit":5}}}'
```

[Browse the project catalog](../../README.md) · [Join FEZI Studio on Telegram](https://t.me/FeziStudio)

## Maintainer

Created by FEZI Studio · [fzi.app](https://fzi.app) · [Persian Dark Horse](https://persianDarkhorse.com)

## Reviewed download

[Reviewed related catalog source v1.0](../../docs/downloads/plugins/fezi-plugins.zip) — MIT. Legacy FEZI AI public catalog static source; only one documented add-on and one bot template, not the current 42 plugin catalog. Images omitted/replaced with original diagram, nested zip replaced with reviewed source add-on. Catalog validator passed.

SHA-256: `afa0a0a0efb928dba4450a64aa6bd825384c729251636f3a5f9e0cff63d0661d`
