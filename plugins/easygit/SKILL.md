---
name: easygit
description: "Use for EasyGit workflows. Simplify daily Git repository operations through understandable branch, commit and review workflows."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# EasyGit

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Check repository and branch.
2. Inspect the diff.
3. Prepare a meaningful commit.
4. Review push or pull request before executing.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> My project ZIP has app/package.json, app/node_modules, and app/.env. Tell me what to commit, write the .gitignore, and outline my first commit.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
