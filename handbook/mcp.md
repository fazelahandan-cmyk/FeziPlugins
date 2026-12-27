# MCP API and compatibility

Configure a local MCP client to run `node /absolute/path/to/FeziPlugins/mcp/stdio.mjs`. The SDK handles initialization over standard input and output. For the existing local HTTP transport, start `node mcp/server.mjs` and use `http://127.0.0.1:3000/mcp`.

| Tool | Inputs |
| --- | --- |
| list_plugins | Optional category |
| get_plugin | Project slug |
| list_downloads | Optional project slug |
| plugin_skills | Project slug, optional query and limit |
| search_skills | Query and optional limit |
| read_skill | Path returned by a lookup |

Call `plugin_skills` with `{"slug":"arina-live"}`, then use the returned `projectSkill` in `read_skill`. The Agent Skill and reference matches describe workflows. Any execution depends on the client and the tools connected to it.

| Client | Verification |
| --- | --- |
| Official TypeScript SDK | Automated local tool discovery and calls over stdio |
| MCP Inspector | See the upgrade report for the CLI result |
| ChatGPT | Unverified. A hosted HTTPS endpoint and platform setup are still needed. |
| Claude | Unverified in the Claude client |
| Gemini | Unverified in the Gemini client |
| DeepSeek | Unverified in the DeepSeek client |
| Cursor | Unverified in Cursor |
| VS Code | Unverified in VS Code |
| GitHub Copilot | Unverified in GitHub Copilot |
| Codex | Unverified in the Codex client |
| Other MCP clients | Validate in the intended environment |
