---
name: fezi-plugins
description: "Use for FEZI Plugins workflows. Provide a browsable, accurate index of FEZI plugin documentation, assets and reusable skills."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Plugins

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Find a matching tool.
2. Review scope and prerequisites.
3. Download available documentation or assets.
4. Verify runtime status before connection.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Compare my two plugin packages, one with a PDF and one with a SKILL.md. Tell me what each contains and what evidence would establish a live connection.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
