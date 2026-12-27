---
name: plugin-finder
description: "Use for Plugin Finder workflows. Find appropriate plugin or tool candidates using public documentation and check integration prerequisites."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Plugin Finder

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Describe required capability.
2. Compare documented tools.
3. Verify install and permission requirements.
4. Recommend a tested or clearly unverified option.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Assess whether I can redistribute code from a public repository with no LICENSE in my plugin. Show the evidence and what permission I would need.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
