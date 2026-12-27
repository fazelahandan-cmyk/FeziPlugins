---
name: fezi-github-publisher-v4
description: "Use for FEZI GitHub Publisher v4 workflows. Prepare repository documentation, source artifacts, metadata and checks before publishing to an authorized GitHub repository."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI GitHub Publisher v4

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Audit files for secrets.
2. Prepare release notes and asset manifest.
3. Confirm the target repository and branch.
4. Validate published artifacts.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Draft my v2 release notes for the price-to-amount rename. Explain the migration and list the files to publish. Keep my .env file out of the release.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
