---
name: wan2-free
description: "Use for Wan2 Free workflows. Plan video generation using compatible Wan models and available compute while checking costs and model requirements."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Wan2 Free

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Select a compatible model.
2. Confirm hardware or provider limits.
3. Prepare a shot prompt.
4. Inspect generated clips and rights.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Write a prompt for my five-second vertical video of a cup rotating on a table. Describe the movement, framing, and how to judge the result.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
