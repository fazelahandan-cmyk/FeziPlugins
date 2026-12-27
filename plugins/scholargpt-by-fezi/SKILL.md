---
name: scholargpt-by-fezi
description: "Use for ScholarGPT by FEZI workflows. Structure scholarly research around evidence, reproducible search strategies, source assessment and documented writing."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# ScholarGPT by FEZI

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Define a research question.
2. Search relevant scholarly databases.
3. Compare study methodologies.
4. Draft a cited literature review.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Help me study how sleep affects student concentration. Draft a research question, a search strategy, and criteria for including studies.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
