---
name: fezi-telegram-bot-maker
description: "Use for FEZI Telegram Bot Maker workflows. Design Telegram bots and Mini Apps with documented message flows, authorization and safe credential handling."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Telegram Bot Maker

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Define supported commands.
2. Check Bot API permissions.
3. Implement and test flows.
4. Deploy with protected secrets.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Create starter code for my Telegram bot with /start and /help using polling. Read BOT_TOKEN from the environment and show how to try it locally.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
