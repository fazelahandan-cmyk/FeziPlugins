---
name: big-fish
description: "Use for Big Fish workflows. Present authorized GitHub projects as browsable tool pages with clear dependencies, artifact links and setup guidance."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Big Fish

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inspect the repository and license.
2. Inventory public files and dependencies.
3. Draft overview and download instructions.
4. Verify each link against the actual artifact.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Write a quick start for my project with pnpm-lock.yaml and a dev script. Include the relevant files, install and start commands, and how I can tell it started.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
