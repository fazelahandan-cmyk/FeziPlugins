---
name: super-plugin
description: "Use for Super Plugin workflows. Organize multiple plugins and reusable skills into a documented workflow, checking permissions and compatibility."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Super Plugin

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Identify needed capabilities.
2. Select compatible tools.
3. Map handoffs and access.
4. Test the combined workflow.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Help me merge two skills with the same name and different instructions. Compare them, recommend a way to resolve the conflict, and give me a compatibility check.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
