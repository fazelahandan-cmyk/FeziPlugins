<h1><img src="../../docs/logos/skill-creator.png" width="64" height="64" alt=""> Skill Creator</h1>

**Catalog #32 · Developer tools · Documentation-only profile**

Develop reusable agent skills with focused instructions, clear input and output contracts, and validation examples.

**Created by Fazel Esmaeilzadeh · FEZI Studio**

[Agent Skill](SKILL.md) · [Installation](../../handbook/installation.md) · [MCP tools](../../handbook/mcp.md)

## Intended workflows

1. Define skill scope.

2. Draft reusable instructions.

3. Construct representative tests.

4. Refine documentation and limitations.

## What the public materials contain

This page documents the intended product scope. The shared skill collection provides reusable instructions; it does not establish a deployed service, a standalone executable, or a tested connector for this profile.

- [Download logo](../../docs/logos/skill-creator.png)

- [Download the shared 3,675-skill archive](../../docs/downloads/fezi-skills-3675.zip)

## Setup and verification

Before trying an integration, check the actual source package, runtime requirements, license, permitted provider access, and documented installation instructions. Use an isolated test project, keep credentials outside source control, and review external changes before publishing. No independent live runtime is claimed.

## Example request

> Write a reusable SKILL.md for summarizing my meeting notes. Include when to invoke it, the expected output, and a sample input.

## MCP skill lookup

Start the [shared local MCP server](../../mcp/README.md), then run this command to find reference skills for this project.

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"skill-creator","limit":5}}}'
```

[Browse the project catalog](../../README.md) · [Join FEZI Studio on Telegram](https://t.me/FeziStudio)

## Maintainer

Created by FEZI Studio · [fzi.app](https://fzi.app) · [Persian Dark Horse](https://persianDarkhorse.com)
