<h1><img src="../../docs/logos/fezi-telegram-bot-maker.png" width="64" height="64" alt=""> FEZI Telegram Bot Maker</h1>

**Catalog #31 · AI & automation · Documentation-only profile**

Design Telegram bots and Mini Apps with documented message flows, authorization and safe credential handling.

**Created by Fazel Esmaeilzadeh · FEZI Studio**

[Agent Skill](SKILL.md) · [Installation](../../handbook/installation.md) · [MCP tools](../../handbook/mcp.md)

## Intended workflows

1. Define supported commands.

2. Check Bot API permissions.

3. Implement and test flows.

4. Deploy with protected secrets.

## What the public materials contain

This page documents the intended product scope. The shared skill collection provides reusable instructions; it does not establish a deployed service, a standalone executable, or a tested connector for this profile.

- [Download logo](../../docs/logos/fezi-telegram-bot-maker.png)

- [Download the shared 3,675-skill archive](../../docs/downloads/fezi-skills-3675.zip)

## Setup and verification

Before trying an integration, check the actual source package, runtime requirements, license, permitted provider access, and documented installation instructions. Use an isolated test project, keep credentials outside source control, and review external changes before publishing. No independent live runtime is claimed.

## Example request

> Create starter code for my Telegram bot with /start and /help using polling. Read BOT_TOKEN from the environment and show how to try it locally.

## MCP skill lookup

Start the [shared local MCP server](../../mcp/README.md), then run this command to find reference skills for this project.

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-telegram-bot-maker","limit":5}}}'
```

[Browse the project catalog](../../README.md) · [Join FEZI Studio on Telegram](https://t.me/FeziStudio)

## Maintainer

Created by FEZI Studio · [fzi.app](https://fzi.app) · [Persian Dark Horse](https://persianDarkhorse.com)

## Reviewed download

[Reviewed starter template v1.0](../../docs/downloads/plugins/fezi-telegram-bot-maker.zip) — MIT. Telegram information bot starter template only; not full Bot Maker or live relay. No real token included. 7 Python unit tests passed.

SHA-256: `1ff8e927ac45c858f33a9537c78a6eb059f31a98343d9ca2b732d5a1f0de75b1`
