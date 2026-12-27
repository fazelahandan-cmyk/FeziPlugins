---
name: plugin-saz
description: "Use for Plugin Saz workflows. Specify reusable plugin, GPT and skill packages with bounded workflows and permission requirements."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Plugin Saz

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Define intended capabilities.
2. Draft tool and skill descriptions.
3. Design minimal scopes and test cases.
4. Package configuration for review.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Build a local starter plugin that summarizes text I paste. Show the project tree, file contents, a sample request, and a local setup check.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
