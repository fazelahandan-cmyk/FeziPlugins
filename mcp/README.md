# FEZI shared catalog MCP (v1.1.0)

This local, read-only MCP service makes the 42 FEZI project profiles, five reviewed source archives and 3,675 shared reference skills discoverable. It does not execute individual plugins, connect accounts, or install anything in ChatGPT.

## Run locally

Clone the repository with Git, install Node.js 22.12+ and from its root run:

```sh
node mcp/server.mjs
curl http://127.0.0.1:3000/health
```

The HTTP MCP endpoint is `http://127.0.0.1:3000/mcp`. Six tools: `list_plugins`, `get_plugin`, `list_downloads`, `plugin_skills`, `search_skills`, `read_skill`. Skill suggestions use name/topic matching; compatibility is not inferred. The service defaults to loopback and rejects non-local Origin headers.

To make it available in a remote MCP client, deploy an appropriately hardened HTTPS MCP endpoint with rate limits, valid transport and authentication if needed. ChatGPT remote connectors cannot reach localhost. This repository does not by itself provide a hosted endpoint, a verified ChatGPT installation or a blanket authorization to run external operations.

Local smoke checks: 42 of 42 plugin metadata and skill lookups; manifest 5 source packages; 3,675 skill entries; search and read checks passed. Package checksums and test summaries are in [the public manifest](../docs/downloads/manifest.json).

## Standard input and output transport

Use Node.js 22.12+ and run `npm ci` once. In an MCP client that accepts local commands, set the command to `node` and the sole argument to the absolute path of `mcp/stdio.mjs`. The client starts the process. The official MCP SDK handles the transport and protocol negotiation.

The `plugin_skills` result includes the project's exact `projectSkill` path. Pass that value to `read_skill` to retrieve its maintained Agent Skill. Reference matches from the shared archive are also returned.
