<p align="center"><img src="docs/logos/fezi-plugins.png" width="144" alt="FEZI Plugins"></p>

<h1 align="center">FEZI Studio Plugins</h1>

<p align="center">42 projects for AI, creative work, automation, and development by Fazel Esmaeilzadeh (FEZI).</p>

<p align="center"><a href="https://fzi.app">FEZI Studio</a> · <a href="https://persianDarkhorse.com">Persian Dark Horse</a> · <a href="https://t.me/FeziStudio">Join Telegram</a></p>

<p align="center"><img src="assets/fezi-catalog-banner.webp" width="100%" alt="FEZI Studio plugin collection banner"></p>

Browse the collection by category or open a project guide to see its workflow, logo, skill lookup, and available downloads.

[Developer tools](#developer-tools) · [AI & automation](#ai-automation) · [Creator tools](#creator-tools) · [Studio & services](#studio-services) · [Project guides](#project-guides) · [Downloads](#reviewed-source-downloads)

[![42 Agent Skills](https://img.shields.io/badge/Agent%20Skills-42-10b981)](UPGRADE-REPORT.md) · [Compatibility and installation](handbook/installation.md) · [Upgrade report](UPGRADE-REPORT.md)

## Getting started

Start the shared catalog MCP locally with Node.js 22.12 or later. It provides project and skill lookups. Each source package has its own setup requirements.

```sh
git clone https://github.com/fazelahandan-cmyk/FeziPlugins.git
cd FeziPlugins
node mcp/server.mjs
```

[MCP setup guide](mcp/README.md) · [Download all 3,675 skills](docs/downloads/fezi-skills-3675.zip)

<a id="developer-tools"></a>

## Developer tools

<table width="100%">
<tr><th align="left">Plugin</th><th align="left">What it does</th><th align="left">Links</th></tr>
<tr><td><a href="plugins/big-fish/README.md"><img src="docs/logos/big-fish.png" width="48" height="48" alt=""> <strong>Big Fish</strong></a></td><td>Present authorized GitHub projects as browsable tool pages with clear dependencies, artifact links and setup guidance.</td><td><a href="#guide-big-fish">Guide</a> · <a href="docs/logos/big-fish.png">Logo</a></td></tr>
<tr><td><a href="plugins/codex-chatgpt-by-fezi/README.md"><img src="docs/logos/codex-chatgpt-by-fezi.png" width="48" height="48" alt=""> <strong>Codex ChatGPT by FEZI</strong></a></td><td>Guide repository development from architecture inspection through small code changes, testing and release notes.</td><td><a href="#guide-codex-chatgpt-by-fezi">Guide</a> · <a href="docs/logos/codex-chatgpt-by-fezi.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-github-publisher-v4/README.md"><img src="docs/logos/fezi-github-publisher-v4.png" width="48" height="48" alt=""> <strong>FEZI GitHub Publisher v4</strong></a></td><td>Prepare repository documentation, source artifacts, metadata and checks before publishing to an authorized GitHub repository.</td><td><a href="#guide-fezi-github-publisher-v4">Guide</a> · <a href="docs/logos/fezi-github-publisher-v4.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-cloudflare-manager/README.md"><img src="docs/logos/fezi-cloudflare-manager.png" width="48" height="48" alt=""> <strong>FEZI Cloudflare Manager</strong></a></td><td>Document Cloudflare DNS, Workers, domains and deployment workflows with least-privilege configuration and rollback.</td><td><a href="#guide-fezi-cloudflare-manager">Guide</a> · <a href="docs/logos/fezi-cloudflare-manager.png">Logo</a> · <a href="docs/downloads/plugins/fezi-cloudflare-manager.zip">ZIP</a></td></tr>
<tr><td><a href="plugins/fezi-telegram-site-manager/README.md"><img src="docs/logos/fezi-telegram-site-manager.png" width="48" height="48" alt=""> <strong>FEZI Telegram Site Manager</strong></a></td><td>Organize authorized website and Telegram bot management with explicit permission and connection checks.</td><td><a href="#guide-fezi-telegram-site-manager">Guide</a> · <a href="docs/logos/fezi-telegram-site-manager.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-connect-hub/README.md"><img src="docs/logos/fezi-connect-hub.png" width="48" height="48" alt=""> <strong>FEZI Connect Hub</strong></a></td><td>Map connections between services and social accounts while identifying authentication scopes, data flow and missing access.</td><td><a href="#guide-fezi-connect-hub">Guide</a> · <a href="docs/logos/fezi-connect-hub.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-plugins/README.md"><img src="docs/logos/fezi-plugins.png" width="48" height="48" alt=""> <strong>FEZI Plugins</strong></a></td><td>Provide a browsable, accurate index of FEZI plugin documentation, assets and reusable skills.</td><td><a href="#guide-fezi-plugins">Guide</a> · <a href="docs/logos/fezi-plugins.png">Logo</a> · <a href="docs/downloads/plugins/fezi-plugins.zip">ZIP</a></td></tr>
<tr><td><a href="plugins/plugin-saz/README.md"><img src="docs/logos/plugin-saz.png" width="48" height="48" alt=""> <strong>Plugin Saz</strong></a></td><td>Specify reusable plugin, GPT and skill packages with bounded workflows and permission requirements.</td><td><a href="#guide-plugin-saz">Guide</a> · <a href="docs/logos/plugin-saz.png">Logo</a> · <a href="docs/downloads/plugins/plugin-saz.zip">ZIP</a></td></tr>
<tr><td><a href="plugins/easygit/README.md"><img src="docs/logos/easygit.png" width="48" height="48" alt=""> <strong>EasyGit</strong></a></td><td>Simplify daily Git repository operations through understandable branch, commit and review workflows.</td><td><a href="#guide-easygit">Guide</a> · <a href="docs/logos/easygit.png">Logo</a></td></tr>
<tr><td><a href="plugins/replit-websites-deployer/README.md"><img src="docs/logos/replit-websites-deployer.png" width="48" height="48" alt=""> <strong>Replit Websites Deployer</strong></a></td><td>Plan migration of an authorized Replit website to suitable hosting while preserving dependencies and environment configuration.</td><td><a href="#guide-replit-websites-deployer">Guide</a> · <a href="docs/logos/replit-websites-deployer.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-site-control/README.md"><img src="docs/logos/fezi-site-control.png" width="48" height="48" alt=""> <strong>FEZI Site Control</strong></a></td><td>Review authorized website content, structure and deployment operations directly from a documented workflow.</td><td><a href="#guide-fezi-site-control">Guide</a> · <a href="docs/logos/fezi-site-control.png">Logo</a></td></tr>
<tr><td><a href="plugins/plugin-boss/README.md"><img src="docs/logos/plugin-boss.png" width="48" height="48" alt=""> <strong>Plugin Boss</strong></a></td><td>Design specialized agent responsibilities and coordinate tools with explicit boundaries, quality checks and handoffs.</td><td><a href="#guide-plugin-boss">Guide</a> · <a href="docs/logos/plugin-boss.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-website-controller/README.md"><img src="docs/logos/fezi-website-controller.png" width="48" height="48" alt=""> <strong>FEZI Website Controller</strong></a></td><td>Maintain an authorized FEZI Studio website through scoped content updates, quality checks and reversible publishing plans.</td><td><a href="#guide-fezi-website-controller">Guide</a> · <a href="docs/logos/fezi-website-controller.png">Logo</a></td></tr>
<tr><td><a href="plugins/website-builder-pro/README.md"><img src="docs/logos/website-builder-pro.png" width="48" height="48" alt=""> <strong>Website Builder Pro</strong></a></td><td>Plan and build responsive sites and apps from a brief, with accessible layouts, deployment documentation and tests.</td><td><a href="#guide-website-builder-pro">Guide</a> · <a href="docs/logos/website-builder-pro.png">Logo</a></td></tr>
<tr><td><a href="plugins/skill-creator/README.md"><img src="docs/logos/skill-creator.png" width="48" height="48" alt=""> <strong>Skill Creator</strong></a></td><td>Develop reusable agent skills with focused instructions, clear input and output contracts, and validation examples.</td><td><a href="#guide-skill-creator">Guide</a> · <a href="docs/logos/skill-creator.png">Logo</a></td></tr>
<tr><td><a href="plugins/plugin-finder/README.md"><img src="docs/logos/plugin-finder.png" width="48" height="48" alt=""> <strong>Plugin Finder</strong></a></td><td>Find appropriate plugin or tool candidates using public documentation and check integration prerequisites.</td><td><a href="#guide-plugin-finder">Guide</a> · <a href="docs/logos/plugin-finder.png">Logo</a></td></tr>
<tr><td><a href="plugins/super-plugin/README.md"><img src="docs/logos/super-plugin.png" width="48" height="48" alt=""> <strong>Super Plugin</strong></a></td><td>Organize multiple plugins and reusable skills into a documented workflow, checking permissions and compatibility.</td><td><a href="#guide-super-plugin">Guide</a> · <a href="docs/logos/super-plugin.png">Logo</a></td></tr>
<tr><td><a href="plugins/gitfez-host-manager/README.md"><img src="docs/logos/gitfez-host-manager.png" width="48" height="48" alt=""> <strong>GitFez Host Manager</strong></a></td><td>Coordinate repository, hosting and deployment planning with clear service boundaries and safe operational checks.</td><td><a href="#guide-gitfez-host-manager">Guide</a> · <a href="docs/logos/gitfez-host-manager.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-git-pusher/README.md"><img src="docs/logos/fezi-git-pusher.png" width="48" height="48" alt=""> <strong>FEZI Git Pusher</strong></a></td><td>Prepare reviewed Git pushes and publication to authorized GitHub repositories with checks for secrets and unintended changes.</td><td><a href="#guide-fezi-git-pusher">Guide</a> · <a href="docs/logos/fezi-git-pusher.png">Logo</a></td></tr>
<tr><td><a href="plugins/hostgpt-gitfez/README.md"><img src="docs/logos/hostgpt-gitfez.png" width="48" height="48" alt=""> <strong>HostGPT / GitFez</strong></a></td><td>Plan project hosting and deployment through documented build, service configuration and operational checks.</td><td><a href="#guide-hostgpt-gitfez">Guide</a> · <a href="docs/logos/hostgpt-gitfez.png">Logo</a></td></tr>
</table>

<a id="ai-automation"></a>

## AI & automation

<table width="100%">
<tr><th align="left">Plugin</th><th align="left">What it does</th><th align="left">Links</th></tr>
<tr><td><a href="plugins/fezi-tri-agent/README.md"><img src="docs/logos/fezi-tri-agent.png" width="48" height="48" alt=""> <strong>FEZI Tri-Agent</strong></a></td><td>Coordinate Codex, Claude Code and Hermes Agent as distinct planning, implementation and review roles for an authorized development task.</td><td><a href="#guide-fezi-tri-agent">Guide</a> · <a href="docs/logos/fezi-tri-agent.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-web-agent/README.md"><img src="docs/logos/fezi-web-agent.png" width="48" height="48" alt=""> <strong>FEZI Web Agent</strong></a></td><td>Research public web sources and organize authorized browser workflows with source citations and explicit action boundaries.</td><td><a href="#guide-fezi-web-agent">Guide</a> · <a href="docs/logos/fezi-web-agent.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-ai/README.md"><img src="docs/logos/fezi-ai.png" width="48" height="48" alt=""> <strong>FEZI AI</strong></a></td><td>Organize AI tool choices and workflows based on task, provider availability, cost and required permissions.</td><td><a href="#guide-fezi-ai">Guide</a> · <a href="docs/logos/fezi-ai.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-ai-command-center/README.md"><img src="docs/logos/fezi-ai-command-center.png" width="48" height="48" alt=""> <strong>FEZI AI Command Center</strong></a></td><td>Organize AI projects, assigned agents, task state and review evidence in a coherent development workflow.</td><td><a href="#guide-fezi-ai-command-center">Guide</a> · <a href="docs/logos/fezi-ai-command-center.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-automation/README.md"><img src="docs/logos/fezi-automation.png" width="48" height="48" alt=""> <strong>FEZI Automation</strong></a></td><td>Create auditable workflow designs using n8n and reusable skills, with error handling and explicitly scoped service access.</td><td><a href="#guide-fezi-automation">Guide</a> · <a href="docs/logos/fezi-automation.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-agent/README.md"><img src="docs/logos/fezi-agent.png" width="48" height="48" alt=""> <strong>FEZI Agent</strong></a></td><td>Coordinate bounded project-building tasks with transparent status, evidence and checkpoints for review.</td><td><a href="#guide-fezi-agent">Guide</a> · <a href="docs/logos/fezi-agent.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-telegram-bot-maker/README.md"><img src="docs/logos/fezi-telegram-bot-maker.png" width="48" height="48" alt=""> <strong>FEZI Telegram Bot Maker</strong></a></td><td>Design Telegram bots and Mini Apps with documented message flows, authorization and safe credential handling.</td><td><a href="#guide-fezi-telegram-bot-maker">Guide</a> · <a href="docs/logos/fezi-telegram-bot-maker.png">Logo</a> · <a href="docs/downloads/plugins/fezi-telegram-bot-maker.zip">ZIP</a></td></tr>
<tr><td><a href="plugins/uncensored-gpt/README.md"><img src="docs/logos/uncensored-gpt.png" width="48" height="48" alt=""> <strong>Uncensored GPT</strong></a></td><td>Organize creative dialogue and model selection with transparent capabilities, provider rules and user safety boundaries.</td><td><a href="#guide-uncensored-gpt">Guide</a> · <a href="docs/logos/uncensored-gpt.png">Logo</a></td></tr>
</table>

<a id="creator-tools"></a>

## Creator tools

<table width="100%">
<tr><th align="left">Plugin</th><th align="left">What it does</th><th align="left">Links</th></tr>
<tr><td><a href="plugins/scholargpt-by-fezi/README.md"><img src="docs/logos/scholargpt-by-fezi.png" width="48" height="48" alt=""> <strong>ScholarGPT by FEZI</strong></a></td><td>Structure scholarly research around evidence, reproducible search strategies, source assessment and documented writing.</td><td><a href="#guide-scholargpt-by-fezi">Guide</a> · <a href="docs/logos/scholargpt-by-fezi.png">Logo</a></td></tr>
<tr><td><a href="plugins/fedika-video-editor/README.md"><img src="docs/logos/fedika-video-editor.png" width="48" height="48" alt=""> <strong>FEDIKA Video Editor</strong></a></td><td>Plan FFmpeg-based editing from supplied video files, with timeline, audio, captions and export settings.</td><td><a href="#guide-fedika-video-editor">Guide</a> · <a href="docs/logos/fedika-video-editor.png">Logo</a></td></tr>
<tr><td><a href="plugins/video-dna-mcp-editor/README.md"><img src="docs/logos/video-dna-mcp-editor.png" width="48" height="48" alt=""> <strong>Video DNA MCP Editor</strong></a></td><td>Design repeatable editing recipes for short-form clips, batch processing and media metadata.</td><td><a href="#guide-video-dna-mcp-editor">Guide</a> · <a href="docs/logos/video-dna-mcp-editor.png">Logo</a> · <a href="docs/downloads/plugins/video-dna-mcp-editor.zip">ZIP</a></td></tr>
<tr><td><a href="plugins/fezi-scholar/README.md"><img src="docs/logos/fezi-scholar.png" width="48" height="48" alt=""> <strong>FEZI Scholar</strong></a></td><td>Support multilingual scientific research with reference screening, claims verification and transparent bibliographies.</td><td><a href="#guide-fezi-scholar">Guide</a> · <a href="docs/logos/fezi-scholar.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-ai-shorts-studio/README.md"><img src="docs/logos/fezi-ai-shorts-studio.png" width="48" height="48" alt=""> <strong>FEZI AI Shorts Studio</strong></a></td><td>Plan short-form social video production with narrative beats, clip selection, captions and platform-specific export requirements.</td><td><a href="#guide-fezi-ai-shorts-studio">Guide</a> · <a href="docs/logos/fezi-ai-shorts-studio.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-books/README.md"><img src="docs/logos/fezi-books.png" width="48" height="48" alt=""> <strong>FEZI Books</strong></a></td><td>Organize Persian OCR, manuscript editing and book workflows with text validation and readable layouts.</td><td><a href="#guide-fezi-books">Guide</a> · <a href="docs/logos/fezi-books.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-pinterest-batch-publisher/README.md"><img src="docs/logos/fezi-pinterest-batch-publisher.png" width="48" height="48" alt=""> <strong>FEZI Pinterest Batch Publisher</strong></a></td><td>Prepare authorized image collections and descriptive metadata for scheduled or batch Pinterest publication.</td><td><a href="#guide-fezi-pinterest-batch-publisher">Guide</a> · <a href="docs/logos/fezi-pinterest-batch-publisher.png">Logo</a></td></tr>
<tr><td><a href="plugins/persian-type-studio/README.md"><img src="docs/logos/persian-type-studio.png" width="48" height="48" alt=""> <strong>Persian Type Studio</strong></a></td><td>Plan Persian typography, RTL text layouts and font choices for publication and digital design.</td><td><a href="#guide-persian-type-studio">Guide</a> · <a href="docs/logos/persian-type-studio.png">Logo</a></td></tr>
<tr><td><a href="plugins/wan2-free/README.md"><img src="docs/logos/wan2-free.png" width="48" height="48" alt=""> <strong>Wan2 Free</strong></a></td><td>Plan video generation using compatible Wan models and available compute while checking costs and model requirements.</td><td><a href="#guide-wan2-free">Guide</a> · <a href="docs/logos/wan2-free.png">Logo</a></td></tr>
<tr><td><a href="plugins/arina-live/README.md"><img src="docs/logos/arina-live.png" width="48" height="48" alt=""> <strong>Arina Live</strong></a></td><td>Plan live avatar presentations and interactive broadcast workflows, including script, audio, moderation and consent.</td><td><a href="#guide-arina-live">Guide</a> · <a href="docs/logos/arina-live.png">Logo</a></td></tr>
</table>

<a id="studio-services"></a>

## Studio & services

<table width="100%">
<tr><th align="left">Plugin</th><th align="left">What it does</th><th align="left">Links</th></tr>
<tr><td><a href="plugins/unlimited-email/README.md"><img src="docs/logos/unlimited-email.png" width="48" height="48" alt=""> <strong>Unlimited Email</strong></a></td><td>Design approved email and alias workflows with clear provider limits, consent, authentication and abuse safeguards.</td><td><a href="#guide-unlimited-email">Guide</a> · <a href="docs/logos/unlimited-email.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-studio-premium/README.md"><img src="docs/logos/fezi-studio-premium.png" width="48" height="48" alt=""> <strong>FEZI Studio Premium</strong></a></td><td>Coordinate advanced development and deployment workflows with clear component availability, testing and cost checks.</td><td><a href="#guide-fezi-studio-premium">Guide</a> · <a href="docs/logos/fezi-studio-premium.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezi-studio/README.md"><img src="docs/logos/fezi-studio.png" width="48" height="48" alt=""> <strong>FEZI Studio</strong></a></td><td>Present the central FEZI Studio collection and connect users to its documented projects, services and release information.</td><td><a href="#guide-fezi-studio">Guide</a> · <a href="docs/logos/fezi-studio.png">Logo</a></td></tr>
<tr><td><a href="plugins/fezipay/README.md"><img src="docs/logos/fezipay.png" width="48" height="48" alt=""> <strong>FeziPay</strong></a></td><td>Design legitimate payment and invoicing workflows with provider requirements, reconciliation and privacy safeguards.</td><td><a href="#guide-fezipay">Guide</a> · <a href="docs/logos/fezipay.png">Logo</a></td></tr>
</table>

## Project guides

Each MCP example looks up relevant reference skills for that project using the shared local server.

<a id="guide-big-fish"></a>

<h3><img src="docs/logos/big-fish.png" width="48" height="48" alt=""> Big Fish</h3>

Present authorized GitHub projects as browsable tool pages with clear dependencies, artifact links and setup guidance.

**Workflow**

1. Inspect the repository and license.
2. Inventory public files and dependencies.
3. Draft overview and download instructions.
4. Verify each link against the actual artifact.

**Example request**

> Write a quick start for my project with pnpm-lock.yaml and a dev script. Include the relevant files, install and start commands, and how I can tell it started.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"big-fish","limit":5}}}'
```

[Project page](plugins/big-fish/README.md) · [Download logo](docs/logos/big-fish.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-tri-agent"></a>

<h3><img src="docs/logos/fezi-tri-agent.png" width="48" height="48" alt=""> FEZI Tri-Agent</h3>

Coordinate Codex, Claude Code and Hermes Agent as distinct planning, implementation and review roles for an authorized development task.

**Workflow**

1. Define the task and scope.
2. Assign separate agent roles.
3. Compare code reviews and test results.
4. Merge only reviewed changes.

**Example request**

> Split my login API change into planning, implementation, and review. Give each role a brief, a merge order, and shared acceptance criteria.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-tri-agent","limit":5}}}'
```

[Project page](plugins/fezi-tri-agent/README.md) · [Download logo](docs/logos/fezi-tri-agent.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-codex-chatgpt-by-fezi"></a>

<h3><img src="docs/logos/codex-chatgpt-by-fezi.png" width="48" height="48" alt=""> Codex ChatGPT by FEZI</h3>

Guide repository development from architecture inspection through small code changes, testing and release notes.

**Workflow**

1. Inspect project structure.
2. Propose a focused implementation.
3. Run available checks.
4. Prepare a reviewed commit or pull request.

**Example request**

> Fix my Python avg(xs) function so it returns None for an empty list. Show the patch and checks for empty and populated lists.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"codex-chatgpt-by-fezi","limit":5}}}'
```

[Project page](plugins/codex-chatgpt-by-fezi/README.md) · [Download logo](docs/logos/codex-chatgpt-by-fezi.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-web-agent"></a>

<h3><img src="docs/logos/fezi-web-agent.png" width="48" height="48" alt=""> FEZI Web Agent</h3>

Research public web sources and organize authorized browser workflows with source citations and explicit action boundaries.

**Workflow**

1. Identify reliable sources.
2. Gather relevant evidence.
3. Summarize findings with references.
4. Request approval for external actions.

**Example request**

> Compare my two announcements. One says capacity is 50, the other 80, and neither has a date. Show the evidence and what I still need to verify.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-web-agent","limit":5}}}'
```

[Project page](plugins/fezi-web-agent/README.md) · [Download logo](docs/logos/fezi-web-agent.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-scholargpt-by-fezi"></a>

<h3><img src="docs/logos/scholargpt-by-fezi.png" width="48" height="48" alt=""> ScholarGPT by FEZI</h3>

Structure scholarly research around evidence, reproducible search strategies, source assessment and documented writing.

**Workflow**

1. Define a research question.
2. Search relevant scholarly databases.
3. Compare study methodologies.
4. Draft a cited literature review.

**Example request**

> Help me study how sleep affects student concentration. Draft a research question, a search strategy, and criteria for including studies.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"scholargpt-by-fezi","limit":5}}}'
```

[Project page](plugins/scholargpt-by-fezi/README.md) · [Download logo](docs/logos/scholargpt-by-fezi.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-github-publisher-v4"></a>

<h3><img src="docs/logos/fezi-github-publisher-v4.png" width="48" height="48" alt=""> FEZI GitHub Publisher v4</h3>

Prepare repository documentation, source artifacts, metadata and checks before publishing to an authorized GitHub repository.

**Workflow**

1. Audit files for secrets.
2. Prepare release notes and asset manifest.
3. Confirm the target repository and branch.
4. Validate published artifacts.

**Example request**

> Draft my v2 release notes for the price-to-amount rename. Explain the migration and list the files to publish. Keep my .env file out of the release.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-github-publisher-v4","limit":5}}}'
```

[Project page](plugins/fezi-github-publisher-v4/README.md) · [Download logo](docs/logos/fezi-github-publisher-v4.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fedika-video-editor"></a>

<h3><img src="docs/logos/fedika-video-editor.png" width="48" height="48" alt=""> FEDIKA Video Editor</h3>

Plan FFmpeg-based editing from supplied video files, with timeline, audio, captions and export settings.

**Workflow**

1. Inspect media properties.
2. Map edits to timeline and filters.
3. Render a test segment.
4. Export and inspect the resulting video.

**Example request**

> Give me an FFmpeg command to cut in.mp4 from second 12 to second 27. Include the expected duration and output filename.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fedika-video-editor","limit":5}}}'
```

[Project page](plugins/fedika-video-editor/README.md) · [Download logo](docs/logos/fedika-video-editor.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-video-dna-mcp-editor"></a>

<h3><img src="docs/logos/video-dna-mcp-editor.png" width="48" height="48" alt=""> Video DNA MCP Editor</h3>

Design repeatable editing recipes for short-form clips, batch processing and media metadata.

**Workflow**

1. Inventory source clips.
2. Choose a reusable clip recipe.
3. Plan captions, framing and audio.
4. Validate outputs before batch export.

**Example request**

> Review my clip ranges 0–20, 15–30, and 30–50 seconds. Flag overlaps and propose three distinct clips with output filenames.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"video-dna-mcp-editor","limit":5}}}'
```

[Project page](plugins/video-dna-mcp-editor/README.md) · [Download logo](docs/logos/video-dna-mcp-editor.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

**Source download** · [ZIP v0.7.0](docs/downloads/plugins/video-dna-mcp-editor.zip) · MIT. VIDEO DNA SuperCore related source add-on, not the full VIDEO DNA editor runtime. Optional authorized YouTube import, local processing. Original images, nested downloads, publish workflows omitted.

<a id="guide-fezi-cloudflare-manager"></a>

<h3><img src="docs/logos/fezi-cloudflare-manager.png" width="48" height="48" alt=""> FEZI Cloudflare Manager</h3>

Document Cloudflare DNS, Workers, domains and deployment workflows with least-privilege configuration and rollback.

**Workflow**

1. Inventory authorized zones and projects.
2. Inspect DNS records and worker configuration.
3. Prepare reviewed changes.
4. Verify deployment and rollback readiness.

**Example request**

> My www.example.org has both an A and a CNAME record. Explain the conflict and draft a change, verification, and rollback plan.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-cloudflare-manager","limit":5}}}'
```

[Project page](plugins/fezi-cloudflare-manager/README.md) · [Download logo](docs/logos/fezi-cloudflare-manager.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

**Source download** · [ZIP v1.0.1](docs/downloads/plugins/fezi-cloudflare-manager.zip) · MIT. Local MCP bridge. Real Cloudflare actions require user-supplied credentials and permission; no external calls tested.

<a id="guide-fezi-telegram-site-manager"></a>

<h3><img src="docs/logos/fezi-telegram-site-manager.png" width="48" height="48" alt=""> FEZI Telegram Site Manager</h3>

Organize authorized website and Telegram bot management with explicit permission and connection checks.

**Workflow**

1. Identify owned bot and site.
2. Map required credentials and permissions.
3. Prepare a scoped workflow.
4. Test on a private destination.

**Example request**

> Design a status command for my Telegram bot. My website returns HTTP 200, but the webhook has no data. Show the user message and failure states.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-telegram-site-manager","limit":5}}}'
```

[Project page](plugins/fezi-telegram-site-manager/README.md) · [Download logo](docs/logos/fezi-telegram-site-manager.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-scholar"></a>

<h3><img src="docs/logos/fezi-scholar.png" width="48" height="48" alt=""> FEZI Scholar</h3>

Support multilingual scientific research with reference screening, claims verification and transparent bibliographies.

**Workflow**

1. Define inclusion criteria.
2. Gather relevant sources.
3. Evaluate conflicting evidence.
4. Produce a cited synthesis.

**Example request**

> Normalize doi:10.1234/ABC and https://doi.org/10.1234/abc without web access. Show duplicates and label which details remain unverified.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-scholar","limit":5}}}'
```

[Project page](plugins/fezi-scholar/README.md) · [Download logo](docs/logos/fezi-scholar.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-connect-hub"></a>

<h3><img src="docs/logos/fezi-connect-hub.png" width="48" height="48" alt=""> FEZI Connect Hub</h3>

Map connections between services and social accounts while identifying authentication scopes, data flow and missing access.

**Workflow**

1. Inventory required services.
2. Map permission scopes.
3. Create an integration plan.
4. Verify connections without storing plaintext secrets.

**Example request**

> My account connection can read data, but publishing returns HTTP 403. Help me check permissions and propose the next verification step.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-connect-hub","limit":5}}}'
```

[Project page](plugins/fezi-connect-hub/README.md) · [Download logo](docs/logos/fezi-connect-hub.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-ai-shorts-studio"></a>

<h3><img src="docs/logos/fezi-ai-shorts-studio.png" width="48" height="48" alt=""> FEZI AI Shorts Studio</h3>

Plan short-form social video production with narrative beats, clip selection, captions and platform-specific export requirements.

**Workflow**

1. Develop a short storyboard.
2. Choose licensed source media.
3. Prepare captions and cuts.
4. Review vertical exports.

**Example request**

> Plan a 20-second short for my bookstore in three shots. Give me timing, narration, and captions.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-ai-shorts-studio","limit":5}}}'
```

[Project page](plugins/fezi-ai-shorts-studio/README.md) · [Download logo](docs/logos/fezi-ai-shorts-studio.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-books"></a>

<h3><img src="docs/logos/fezi-books.png" width="48" height="48" alt=""> FEZI Books</h3>

Organize Persian OCR, manuscript editing and book workflows with text validation and readable layouts.

**Workflow**

1. Inspect supplied document pages.
2. Extract and proofread text.
3. Structure chapters and typography.
4. Package the edited manuscript.

**Example request**

> Clean up this OCR from page 7 of my book: كتاب را مي خوانم [ناخوانا] A-12. Preserve the unclear passage and show what you corrected.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-books","limit":5}}}'
```

[Project page](plugins/fezi-books/README.md) · [Download logo](docs/logos/fezi-books.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-pinterest-batch-publisher"></a>

<h3><img src="docs/logos/fezi-pinterest-batch-publisher.png" width="48" height="48" alt=""> FEZI Pinterest Batch Publisher</h3>

Prepare authorized image collections and descriptive metadata for scheduled or batch Pinterest publication.

**Workflow**

1. Inventory licensed images.
2. Draft titles and descriptions.
3. Review target boards and schedule.
4. Check publication results after approval.

**Example request**

> Prepare a Pinterest CSV draft for my Nature board. a.jpg and b.jpg have the same hash. Flag the duplicate and show which item is ready for review.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-pinterest-batch-publisher","limit":5}}}'
```

[Project page](plugins/fezi-pinterest-batch-publisher/README.md) · [Download logo](docs/logos/fezi-pinterest-batch-publisher.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-plugins"></a>

<h3><img src="docs/logos/fezi-plugins.png" width="48" height="48" alt=""> FEZI Plugins</h3>

Provide a browsable, accurate index of FEZI plugin documentation, assets and reusable skills.

**Workflow**

1. Find a matching tool.
2. Review scope and prerequisites.
3. Download available documentation or assets.
4. Verify runtime status before connection.

**Example request**

> Compare my two plugin packages, one with a PDF and one with a SKILL.md. Tell me what each contains and what evidence would establish a live connection.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-plugins","limit":5}}}'
```

[Project page](plugins/fezi-plugins/README.md) · [Download logo](docs/logos/fezi-plugins.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

**Source download** · [ZIP v1.0](docs/downloads/plugins/fezi-plugins.zip) · MIT. Legacy FEZI AI public catalog static source; only one documented add-on and one bot template, not the current 42 plugin catalog. Images omitted/replaced with original diagram, nested zip replaced with reviewed source add-on.

<a id="guide-plugin-saz"></a>

<h3><img src="docs/logos/plugin-saz.png" width="48" height="48" alt=""> Plugin Saz</h3>

Specify reusable plugin, GPT and skill packages with bounded workflows and permission requirements.

**Workflow**

1. Define intended capabilities.
2. Draft tool and skill descriptions.
3. Design minimal scopes and test cases.
4. Package configuration for review.

**Example request**

> Build a local starter plugin that summarizes text I paste. Show the project tree, file contents, a sample request, and a local setup check.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"plugin-saz","limit":5}}}'
```

[Project page](plugins/plugin-saz/README.md) · [Download logo](docs/logos/plugin-saz.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

**Source download** · [ZIP v1.0.1](docs/downloads/plugins/plugin-saz.zip) · MIT. Local offline package generator. Historical metadata index reduced to bundled skills; third-party redistribution rights not assumed. No deployment or platform installation.

<a id="guide-easygit"></a>

<h3><img src="docs/logos/easygit.png" width="48" height="48" alt=""> EasyGit</h3>

Simplify daily Git repository operations through understandable branch, commit and review workflows.

**Workflow**

1. Check repository and branch.
2. Inspect the diff.
3. Prepare a meaningful commit.
4. Review push or pull request before executing.

**Example request**

> My project ZIP has app/package.json, app/node_modules, and app/.env. Tell me what to commit, write the .gitignore, and outline my first commit.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"easygit","limit":5}}}'
```

[Project page](plugins/easygit/README.md) · [Download logo](docs/logos/easygit.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-persian-type-studio"></a>

<h3><img src="docs/logos/persian-type-studio.png" width="48" height="48" alt=""> Persian Type Studio</h3>

Plan Persian typography, RTL text layouts and font choices for publication and digital design.

**Workflow**

1. Inspect language and font needs.
2. Choose licensed fonts.
3. Check shaping and line breaks.
4. Export reviewed typography assets.

**Example request**

> Make my heading «نسخه FEZI v2.1 مي آيد» right-to-left in HTML. Keep the product name and version readable, and give me a small CSS example.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"persian-type-studio","limit":5}}}'
```

[Project page](plugins/persian-type-studio/README.md) · [Download logo](docs/logos/persian-type-studio.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-ai"></a>

<h3><img src="docs/logos/fezi-ai.png" width="48" height="48" alt=""> FEZI AI</h3>

Organize AI tool choices and workflows based on task, provider availability, cost and required permissions.

**Workflow**

1. Describe the task.
2. Compare available models and tools.
3. Select a bounded workflow.
4. Review output quality and cost.

**Example request**

> Which FEZI tool fits my DOI cleanup task? Recommend one, explain what I need to provide, and write my first prompt.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-ai","limit":5}}}'
```

[Project page](plugins/fezi-ai/README.md) · [Download logo](docs/logos/fezi-ai.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-replit-websites-deployer"></a>

<h3><img src="docs/logos/replit-websites-deployer.png" width="48" height="48" alt=""> Replit Websites Deployer</h3>

Plan migration of an authorized Replit website to suitable hosting while preserving dependencies and environment configuration.

**Workflow**

1. Audit runtime and build instructions.
2. Check environment variable requirements.
3. Prepare target host configuration.
4. Test deployment and rollback.

**Example request**

> My Node app on Replit stores images in a local uploads folder. Show what I should change before moving to a host with temporary storage.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"replit-websites-deployer","limit":5}}}'
```

[Project page](plugins/replit-websites-deployer/README.md) · [Download logo](docs/logos/replit-websites-deployer.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-site-control"></a>

<h3><img src="docs/logos/fezi-site-control.png" width="48" height="48" alt=""> FEZI Site Control</h3>

Review authorized website content, structure and deployment operations directly from a documented workflow.

**Workflow**

1. Confirm site ownership and access.
2. Inspect requested change.
3. Prepare a reversible patch.
4. Verify the result on the site.

**Example request**

> My save button can be clicked repeatedly while the request is pending. Show a focused fix and how I can reproduce and verify it.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-site-control","limit":5}}}'
```

[Project page](plugins/fezi-site-control/README.md) · [Download logo](docs/logos/fezi-site-control.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-plugin-boss"></a>

<h3><img src="docs/logos/plugin-boss.png" width="48" height="48" alt=""> Plugin Boss</h3>

Design specialized agent responsibilities and coordinate tools with explicit boundaries, quality checks and handoffs.

**Workflow**

1. Break the goal into tasks.
2. Assign compatible agents and permissions.
3. Set evidence and quality gates.
4. Review completed outputs.

**Example request**

> Design a read-only reviewer role for my contract review workflow. Give me the permissions and two acceptance checks.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"plugin-boss","limit":5}}}'
```

[Project page](plugins/plugin-boss/README.md) · [Download logo](docs/logos/plugin-boss.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-website-controller"></a>

<h3><img src="docs/logos/fezi-website-controller.png" width="48" height="48" alt=""> FEZI Website Controller</h3>

Maintain an authorized FEZI Studio website through scoped content updates, quality checks and reversible publishing plans.

**Workflow**

1. Inspect current site version.
2. Identify intended edits.
3. Preview and review changes.
4. Publish only approved changes and verify.

**Example request**

> Use the Arina README to assess guest access to a featured image. Show documented roles and routes, and distinguish them from what requires testing.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-website-controller","limit":5}}}'
```

[Project page](plugins/fezi-website-controller/README.md) · [Download logo](docs/logos/fezi-website-controller.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-ai-command-center"></a>

<h3><img src="docs/logos/fezi-ai-command-center.png" width="48" height="48" alt=""> FEZI AI Command Center</h3>

Organize AI projects, assigned agents, task state and review evidence in a coherent development workflow.

**Workflow**

1. Inventory tasks and dependencies.
2. Define agent roles.
3. Track milestones and blockers.
4. Verify completed work against acceptance criteria.

**Example request**

> My release depends on tests, tests depend on an API, and the API depends on the release. Identify the cycle and propose a workable order.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-ai-command-center","limit":5}}}'
```

[Project page](plugins/fezi-ai-command-center/README.md) · [Download logo](docs/logos/fezi-ai-command-center.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-wan2-free"></a>

<h3><img src="docs/logos/wan2-free.png" width="48" height="48" alt=""> Wan2 Free</h3>

Plan video generation using compatible Wan models and available compute while checking costs and model requirements.

**Workflow**

1. Select a compatible model.
2. Confirm hardware or provider limits.
3. Prepare a shot prompt.
4. Inspect generated clips and rights.

**Example request**

> Write a prompt for my five-second vertical video of a cup rotating on a table. Describe the movement, framing, and how to judge the result.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"wan2-free","limit":5}}}'
```

[Project page](plugins/wan2-free/README.md) · [Download logo](docs/logos/wan2-free.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-unlimited-email"></a>

<h3><img src="docs/logos/unlimited-email.png" width="48" height="48" alt=""> Unlimited Email</h3>

Design approved email and alias workflows with clear provider limits, consent, authentication and abuse safeguards.

**Workflow**

1. Inventory authorized addresses.
2. Check provider rules.
3. Configure legitimate aliases or templates.
4. Review recipients and deliverability.

**Example request**

> Draft a short email to follow up on my invoice. Give me a subject and body with a placeholder for the recipient.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"unlimited-email","limit":5}}}'
```

[Project page](plugins/unlimited-email/README.md) · [Download logo](docs/logos/unlimited-email.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-automation"></a>

<h3><img src="docs/logos/fezi-automation.png" width="48" height="48" alt=""> FEZI Automation</h3>

Create auditable workflow designs using n8n and reusable skills, with error handling and explicitly scoped service access.

**Workflow**

1. Map triggers and actions.
2. Configure least-privilege credentials.
3. Add retries and validation.
4. Test before scheduling.

**Example request**

> Design an n8n workflow for my order webhook that handles a repeated event_id. Include the nodes and sample success and duplicate inputs.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-automation","limit":5}}}'
```

[Project page](plugins/fezi-automation/README.md) · [Download logo](docs/logos/fezi-automation.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-website-builder-pro"></a>

<h3><img src="docs/logos/website-builder-pro.png" width="48" height="48" alt=""> Website Builder Pro</h3>

Plan and build responsive sites and apps from a brief, with accessible layouts, deployment documentation and tests.

**Workflow**

1. Define pages and user flows.
2. Create accessible interface.
3. Implement and test features.
4. Prepare deployment instructions.

**Example request**

> Build a Persian landing page for my café with an English language toggle. Give me the files and instructions to preview the page.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"website-builder-pro","limit":5}}}'
```

[Project page](plugins/website-builder-pro/README.md) · [Download logo](docs/logos/website-builder-pro.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-agent"></a>

<h3><img src="docs/logos/fezi-agent.png" width="48" height="48" alt=""> FEZI Agent</h3>

Coordinate bounded project-building tasks with transparent status, evidence and checkpoints for review.

**Workflow**

1. Clarify goal and constraints.
2. Break work into steps.
3. Execute authorized operations.
4. Verify outputs and hand off remaining work.

**Example request**

> Create a task tracker CSV for me with title, owner, and status columns and two example rows. Show me how to use it.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-agent","limit":5}}}'
```

[Project page](plugins/fezi-agent/README.md) · [Download logo](docs/logos/fezi-agent.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-telegram-bot-maker"></a>

<h3><img src="docs/logos/fezi-telegram-bot-maker.png" width="48" height="48" alt=""> FEZI Telegram Bot Maker</h3>

Design Telegram bots and Mini Apps with documented message flows, authorization and safe credential handling.

**Workflow**

1. Define supported commands.
2. Check Bot API permissions.
3. Implement and test flows.
4. Deploy with protected secrets.

**Example request**

> Create starter code for my Telegram bot with /start and /help using polling. Read BOT_TOKEN from the environment and show how to try it locally.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-telegram-bot-maker","limit":5}}}'
```

[Project page](plugins/fezi-telegram-bot-maker/README.md) · [Download logo](docs/logos/fezi-telegram-bot-maker.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

**Source download** · [ZIP v1.0](docs/downloads/plugins/fezi-telegram-bot-maker.zip) · MIT. Telegram information bot starter template only; not full Bot Maker or live relay. No real token included.

<a id="guide-skill-creator"></a>

<h3><img src="docs/logos/skill-creator.png" width="48" height="48" alt=""> Skill Creator</h3>

Develop reusable agent skills with focused instructions, clear input and output contracts, and validation examples.

**Workflow**

1. Define skill scope.
2. Draft reusable instructions.
3. Construct representative tests.
4. Refine documentation and limitations.

**Example request**

> Write a reusable SKILL.md for summarizing my meeting notes. Include when to invoke it, the expected output, and a sample input.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"skill-creator","limit":5}}}'
```

[Project page](plugins/skill-creator/README.md) · [Download logo](docs/logos/skill-creator.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-plugin-finder"></a>

<h3><img src="docs/logos/plugin-finder.png" width="48" height="48" alt=""> Plugin Finder</h3>

Find appropriate plugin or tool candidates using public documentation and check integration prerequisites.

**Workflow**

1. Describe required capability.
2. Compare documented tools.
3. Verify install and permission requirements.
4. Recommend a tested or clearly unverified option.

**Example request**

> Assess whether I can redistribute code from a public repository with no LICENSE in my plugin. Show the evidence and what permission I would need.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"plugin-finder","limit":5}}}'
```

[Project page](plugins/plugin-finder/README.md) · [Download logo](docs/logos/plugin-finder.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-arina-live"></a>

<h3><img src="docs/logos/arina-live.png" width="48" height="48" alt=""> Arina Live</h3>

Plan live avatar presentations and interactive broadcast workflows, including script, audio, moderation and consent.

**Workflow**

1. Define character and presentation.
2. Prepare script and licensed assets.
3. Configure approved live tools.
4. Review latency and output quality.

**Example request**

> Plan my one-minute Arina introduction. Give me a timed rundown, sample audience replies, and a fallback message if the stream disconnects.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"arina-live","limit":5}}}'
```

[Project page](plugins/arina-live/README.md) · [Download logo](docs/logos/arina-live.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-uncensored-gpt"></a>

<h3><img src="docs/logos/uncensored-gpt.png" width="48" height="48" alt=""> Uncensored GPT</h3>

Organize creative dialogue and model selection with transparent capabilities, provider rules and user safety boundaries.

**Workflow**

1. Choose a suitable model.
2. Define creative brief.
3. Review conversational output.
4. Apply provider and content requirements.

**Example request**

> Rewrite “The train arrived at five” for my story in two tones, humorous and mysterious. Explain when I might choose each.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"uncensored-gpt","limit":5}}}'
```

[Project page](plugins/uncensored-gpt/README.md) · [Download logo](docs/logos/uncensored-gpt.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-studio-premium"></a>

<h3><img src="docs/logos/fezi-studio-premium.png" width="48" height="48" alt=""> FEZI Studio Premium</h3>

Coordinate advanced development and deployment workflows with clear component availability, testing and cost checks.

**Workflow**

1. Define project requirements.
2. Compare available services and cost.
3. Plan development and deployment.
4. Verify each integration.

**Example request**

> My system receives 12 jobs per minute and each job takes 20 seconds. Estimate the minimum concurrency and flag where I need headroom.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-studio-premium","limit":5}}}'
```

[Project page](plugins/fezi-studio-premium/README.md) · [Download logo](docs/logos/fezi-studio-premium.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-super-plugin"></a>

<h3><img src="docs/logos/super-plugin.png" width="48" height="48" alt=""> Super Plugin</h3>

Organize multiple plugins and reusable skills into a documented workflow, checking permissions and compatibility.

**Workflow**

1. Identify needed capabilities.
2. Select compatible tools.
3. Map handoffs and access.
4. Test the combined workflow.

**Example request**

> Help me merge two skills with the same name and different instructions. Compare them, recommend a way to resolve the conflict, and give me a compatibility check.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"super-plugin","limit":5}}}'
```

[Project page](plugins/super-plugin/README.md) · [Download logo](docs/logos/super-plugin.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-studio"></a>

<h3><img src="docs/logos/fezi-studio.png" width="48" height="48" alt=""> FEZI Studio</h3>

Present the central FEZI Studio collection and connect users to its documented projects, services and release information.

**Workflow**

1. Browse service categories.
2. Review individual project pages.
3. Locate approved resources.
4. Confirm availability and support details.

**Example request**

> Draft a Persian navigation menu for my five Arina and FEZI Studio pages. Include route labels and a mobile layout, and mark service status as unknown.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-studio","limit":5}}}'
```

[Project page](plugins/fezi-studio/README.md) · [Download logo](docs/logos/fezi-studio.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezipay"></a>

<h3><img src="docs/logos/fezipay.png" width="48" height="48" alt=""> FeziPay</h3>

Design legitimate payment and invoicing workflows with provider requirements, reconciliation and privacy safeguards.

**Workflow**

1. Define payment use case.
2. Review authorized provider capabilities.
3. Document records and reconciliation.
4. Test using sandbox transactions.

**Example request**

> My test events include e1 twice for transaction t1, a successful payment of 12,000 rials. Deduplicate them and show the draft reconciliation total.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezipay","limit":5}}}'
```

[Project page](plugins/fezipay/README.md) · [Download logo](docs/logos/fezipay.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-gitfez-host-manager"></a>

<h3><img src="docs/logos/gitfez-host-manager.png" width="48" height="48" alt=""> GitFez Host Manager</h3>

Coordinate repository, hosting and deployment planning with clear service boundaries and safe operational checks.

**Workflow**

1. Inspect repository and host settings.
2. Plan build and secrets configuration.
3. Validate staging deployment.
4. Prepare rollback and release notes.

**Example request**

> My proxy returns 502. My app listens on port 3000 and the upstream points to port 4000. Explain what to verify and how to roll back.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"gitfez-host-manager","limit":5}}}'
```

[Project page](plugins/gitfez-host-manager/README.md) · [Download logo](docs/logos/gitfez-host-manager.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-fezi-git-pusher"></a>

<h3><img src="docs/logos/fezi-git-pusher.png" width="48" height="48" alt=""> FEZI Git Pusher</h3>

Prepare reviewed Git pushes and publication to authorized GitHub repositories with checks for secrets and unintended changes.

**Workflow**

1. Inspect working tree.
2. Review files and commit contents.
3. Confirm remote and branch.
4. Push only when authorized and verify.

**Example request**

> My staged changes include app.js and .env. Show me how to unstage .env, review app.js, and prepare the commit.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"fezi-git-pusher","limit":5}}}'
```

[Project page](plugins/fezi-git-pusher/README.md) · [Download logo](docs/logos/fezi-git-pusher.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

<a id="guide-hostgpt-gitfez"></a>

<h3><img src="docs/logos/hostgpt-gitfez.png" width="48" height="48" alt=""> HostGPT / GitFez</h3>

Plan project hosting and deployment through documented build, service configuration and operational checks.

**Workflow**

1. Inventory application requirements.
2. Compare hosting capabilities.
3. Configure a scoped deployment plan.
4. Validate runtime and domain status.

**Example request**

> Build a deployment status card for my project. Build B succeeded, but live traffic still reaches version A. Include sample JSON and explain when to update each status.

**MCP skill lookup**

```sh
curl http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"plugin_skills","arguments":{"slug":"hostgpt-gitfez","limit":5}}}'
```

[Project page](plugins/hostgpt-gitfez/README.md) · [Download logo](docs/logos/hostgpt-gitfez.png) · [Shared skills](docs/downloads/fezi-skills-3675.zip)

## Reviewed source downloads

Five package archives are available. They are source or related starter projects, not proof of full hosted integrations.

- [video-dna-mcp-editor v0.7.0](docs/downloads/plugins/video-dna-mcp-editor.zip) — Reviewed related source add-on. VIDEO DNA SuperCore related source add-on, not the full VIDEO DNA editor runtime. Optional authorized YouTube import, local processing. Original images, nested downloads, publish workflows omitted. 18 Python unit tests passed.
- [fezi-telegram-bot-maker v1.0](docs/downloads/plugins/fezi-telegram-bot-maker.zip) — Reviewed starter template. Telegram information bot starter template only; not full Bot Maker or live relay. No real token included. 7 Python unit tests passed.
- [fezi-cloudflare-manager v1.0.1](docs/downloads/plugins/fezi-cloudflare-manager.zip) — Reviewed source package. Local MCP bridge. Real Cloudflare actions require user-supplied credentials and permission; no external calls tested. 5 Node mock tests passed.
- [plugin-saz v1.0.1](docs/downloads/plugins/plugin-saz.zip) — Reviewed source package. Local offline package generator. Historical metadata index reduced to bundled skills; third-party redistribution rights not assumed. No deployment or platform installation. 6 Python unit tests passed after historical index removal.
- [fezi-plugins v1.0](docs/downloads/plugins/fezi-plugins.zip) — Reviewed related catalog source. Legacy FEZI AI public catalog static source; only one documented add-on and one bot template, not the current 42 plugin catalog. Images omitted/replaced with original diagram, nested zip replaced with reviewed source add-on. Catalog validator passed.

[Download manifest with SHA-256 checksums](docs/downloads/manifest.json). [Local MCP setup](mcp/README.md).

## Security and verification

Review source files, permissions and licenses before connecting accounts, deploying software or sharing data. Never commit credentials or private data.
© FEZI Studio
