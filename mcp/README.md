# FEZI Skills MCP

This MCP server exposes the public FEZI Studio catalog and **3,675 downloadable skill files** through four tools: `list_plugins`, `get_plugin`, `search_skills`, and `read_skill`.

## Run locally

```bash
git clone https://github.com/fazelahandan-cmyk/FeziPlugins.git
cd FeziPlugins
node mcp/server.mjs
```

The HTTP MCP endpoint is `http://localhost:3000/mcp`. The health endpoint is `http://localhost:3000/health`. Set `PORT` to change the listening port. A remote ChatGPT connection requires an HTTPS deployment of this server and any account setup required by ChatGPT.

This server provides skill discovery and skill text. It does not execute individual plugin services such as video generation, payments, or hosting. Those require the corresponding service code and authorized connections.
