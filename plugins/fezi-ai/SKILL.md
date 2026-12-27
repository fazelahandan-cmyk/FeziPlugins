---
name: fezi-ai
description: "Use for FEZI AI workflows. Organize AI tool choices and workflows based on task, provider availability, cost and required permissions."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI AI

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Describe the task.
2. Compare available models and tools.
3. Select a bounded workflow.
4. Review output quality and cost.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Which FEZI tool fits my DOI cleanup task? Recommend one, explain what I need to provide, and write my first prompt.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
