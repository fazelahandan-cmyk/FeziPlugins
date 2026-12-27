---
name: fezi-telegram-site-manager
description: "Use for FEZI Telegram Site Manager workflows. Organize authorized website and Telegram bot management with explicit permission and connection checks."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Telegram Site Manager

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Identify owned bot and site.
2. Map required credentials and permissions.
3. Prepare a scoped workflow.
4. Test on a private destination.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Design a status command for my Telegram bot. My website returns HTTP 200, but the webhook has no data. Show the user message and failure states.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
