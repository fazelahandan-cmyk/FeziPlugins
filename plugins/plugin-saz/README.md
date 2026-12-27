<h1><img src="../../docs/logos/plugin-saz.png" width="64" height="64" alt=""> Plugin Saz</h1>

**Catalog #17 · Developer tools · Documentation-only profile**

Specify reusable plugin, GPT and skill packages with bounded workflows and permission requirements.

**Created by Fazel Esmaeilzadeh · FEZI Studio**

[Agent Skill](SKILL.md) · [Installation](../../handbook/installation.md) · [MCP tools](../../handbook/mcp.md)

## Intended workflows

1. Define intended capabilities.

2. Draft tool and skill descriptions.

3. Design minimal scopes and test cases.

4. Package configuration for review.

## What the public materials contain

This page documents the intended product scope. The shared skill collection provides reusable instructions; it does not establish a deployed service, a standalone executable, or a tested connector for this profile.

- [Download logo](../../docs/logos/plugin-saz.png)

- [Download the shared 3,675-skill archive](../../docs/downloads/fezi-skills-3675.zip)

## Setup and verification

Before trying an integration, check the actual source package, runtime requirements, license, permitted provider access, and documented installation instructions. Use an isolated test project, keep credentials outside source control, and review external changes before publishing. No independent live runtime is claimed.

## Example request

> Build a local starter plugin that summarizes text I paste. Show the project tree, file contents, a sample request, and a local setup check.

## MCP skill lookup

Start the [shared local MCP server](../../mcp/README.md), then run this command to find reference skills for this project.

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"plugin-saz","limit":5}}}'
```

[Browse the project catalog](../../README.md) · [Join FEZI Studio on Telegram](https://t.me/FeziStudio)

## Maintainer

Created by FEZI Studio · [fzi.app](https://fzi.app) · [Persian Dark Horse](https://persianDarkhorse.com)

## Reviewed download

[Reviewed source package v1.0.1](../../docs/downloads/plugins/plugin-saz.zip) — MIT. Local offline package generator. Historical metadata index reduced to bundled skills; third-party redistribution rights not assumed. No deployment or platform installation. 6 Python unit tests passed after historical index removal.

SHA-256: `3b43ad6e186cc52221070b35bc87aefb61fca56b09ceed1d984992d6805b823f`
