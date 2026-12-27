---
name: arina-live
description: "Use for Arina Live workflows. Plan live avatar presentations and interactive broadcast workflows, including script, audio, moderation and consent."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Arina Live

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Define character and presentation.
2. Prepare script and licensed assets.
3. Configure approved live tools.
4. Review latency and output quality.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Plan my one-minute Arina introduction. Give me a timed rundown, sample audience replies, and a fallback message if the stream disconnects.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
