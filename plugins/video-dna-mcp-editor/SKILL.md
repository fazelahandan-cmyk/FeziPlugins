---
name: video-dna-mcp-editor
description: "Use for Video DNA MCP Editor workflows. Design repeatable editing recipes for short-form clips, batch processing and media metadata."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Video DNA MCP Editor

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inventory source clips.
2. Choose a reusable clip recipe.
3. Plan captions, framing and audio.
4. Validate outputs before batch export.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Review my clip ranges 0–20, 15–30, and 30–50 seconds. Flag overlaps and propose three distinct clips with output filenames.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
