<h1><img src="../../docs/logos/fezi-git-pusher.png" width="64" height="64" alt=""> FEZI Git Pusher</h1>

**Catalog #41 · Developer tools · Documentation-only profile**

Prepare reviewed Git pushes and publication to authorized GitHub repositories with checks for secrets and unintended changes.

**Created by Fazel Esmaeilzadeh · FEZI Studio**

[Agent Skill](SKILL.md) · [Installation](../../handbook/installation.md) · [MCP tools](../../handbook/mcp.md)

## Intended workflows

1. Inspect working tree.

2. Review files and commit contents.

3. Confirm remote and branch.

4. Push only when authorized and verify.

## What the public materials contain

This page documents the intended product scope. The shared skill collection provides reusable instructions; it does not establish a deployed service, a standalone executable, or a tested connector for this profile.

- [Download logo](../../docs/logos/fezi-git-pusher.png)

- [Download the shared 3,675-skill archive](../../docs/downloads/fezi-skills-3675.zip)

## Setup and verification

Before trying an integration, check the actual source package, runtime requirements, license, permitted provider access, and documented installation instructions. Use an isolated test project, keep credentials outside source control, and review external changes before publishing. No independent live runtime is claimed.

## Example request

> My staged changes include app.js and .env. Show me how to unstage .env, review app.js, and prepare the commit.

## MCP skill lookup

Start the [shared local MCP server](../../mcp/README.md), then run this command to find reference skills for this project.

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-git-pusher","limit":5}}}'
```

[Browse the project catalog](../../README.md) · [Join FEZI Studio on Telegram](https://t.me/FeziStudio)

## Maintainer

Created by FEZI Studio · [fzi.app](https://fzi.app) · [Persian Dark Horse](https://persianDarkhorse.com)
