---
name: fezi-web-agent
description: "Use for FEZI Web Agent workflows. Research public web sources and organize authorized browser workflows with source citations and explicit action boundaries."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Web Agent

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Identify reliable sources.
2. Gather relevant evidence.
3. Summarize findings with references.
4. Request approval for external actions.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Compare my two announcements. One says capacity is 50, the other 80, and neither has a date. Show the evidence and what I still need to verify.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
