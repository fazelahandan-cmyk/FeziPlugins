---
name: fezi-git-pusher
description: "Use for FEZI Git Pusher workflows. Prepare reviewed Git pushes and publication to authorized GitHub repositories with checks for secrets and unintended changes."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Git Pusher

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inspect working tree.
2. Review files and commit contents.
3. Confirm remote and branch.
4. Push only when authorized and verify.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> My staged changes include app.js and .env. Show me how to unstage .env, review app.js, and prepare the commit.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
