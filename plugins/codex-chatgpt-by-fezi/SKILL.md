---
name: codex-chatgpt-by-fezi
description: "Use for Codex ChatGPT by FEZI workflows. Guide repository development from architecture inspection through small code changes, testing and release notes."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Codex ChatGPT by FEZI

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inspect project structure.
2. Propose a focused implementation.
3. Run available checks.
4. Prepare a reviewed commit or pull request.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Fix my Python avg(xs) function so it returns None for an empty list. Show the patch and checks for empty and populated lists.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
