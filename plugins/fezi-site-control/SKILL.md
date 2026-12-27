---
name: fezi-site-control
description: "Use for FEZI Site Control workflows. Review authorized website content, structure and deployment operations directly from a documented workflow."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Site Control

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Confirm site ownership and access.
2. Inspect requested change.
3. Prepare a reversible patch.
4. Verify the result on the site.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> My save button can be clicked repeatedly while the request is pending. Show a focused fix and how I can reproduce and verify it.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
