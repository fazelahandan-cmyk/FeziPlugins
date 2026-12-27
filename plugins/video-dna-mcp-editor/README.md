<h1><img src="../../docs/logos/video-dna-mcp-editor.png" width="64" height="64" alt=""> Video DNA MCP Editor</h1>

**Catalog #08 · Creator tools · Documentation-only profile**

Design repeatable editing recipes for short-form clips, batch processing and media metadata.

**Created by Fazel Esmaeilzadeh · FEZI Studio**

[Agent Skill](SKILL.md) · [Installation](../../handbook/installation.md) · [MCP tools](../../handbook/mcp.md)

## Intended workflows

1. Inventory source clips.

2. Choose a reusable clip recipe.

3. Plan captions, framing and audio.

4. Validate outputs before batch export.

## What the public materials contain

This page documents the intended product scope. The shared skill collection provides reusable instructions; it does not establish a deployed service, a standalone executable, or a tested connector for this profile.

- [Download logo](../../docs/logos/video-dna-mcp-editor.png)

- [Download the shared 3,675-skill archive](../../docs/downloads/fezi-skills-3675.zip)

## Setup and verification

Before trying an integration, check the actual source package, runtime requirements, license, permitted provider access, and documented installation instructions. Use an isolated test project, keep credentials outside source control, and review external changes before publishing. No independent live runtime is claimed.

## Example request

> Review my clip ranges 0–20, 15–30, and 30–50 seconds. Flag overlaps and propose three distinct clips with output filenames.

## MCP skill lookup

Start the [shared local MCP server](../../mcp/README.md), then run this command to find reference skills for this project.

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"video-dna-mcp-editor","limit":5}}}'
```

[Browse the project catalog](../../README.md) · [Join FEZI Studio on Telegram](https://t.me/FeziStudio)

## Maintainer

Created by FEZI Studio · [fzi.app](https://fzi.app) · [Persian Dark Horse](https://persianDarkhorse.com)

## Reviewed download

[Reviewed related source add-on v0.7.0](../../docs/downloads/plugins/video-dna-mcp-editor.zip) — MIT. VIDEO DNA SuperCore related source add-on, not the full VIDEO DNA editor runtime. Optional authorized YouTube import, local processing. Original images, nested downloads, publish workflows omitted. 18 Python unit tests passed.

SHA-256: `c157e8362fe50ecccddd9b4c9a8f66f3d6360a6197f4da60187b167e56239f30`
