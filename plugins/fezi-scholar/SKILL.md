---
name: fezi-scholar
description: "Use for FEZI Scholar workflows. Support multilingual scientific research with reference screening, claims verification and transparent bibliographies."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Scholar

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Define inclusion criteria.
2. Gather relevant sources.
3. Evaluate conflicting evidence.
4. Produce a cited synthesis.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Normalize doi:10.1234/ABC and https://doi.org/10.1234/abc without web access. Show duplicates and label which details remain unverified.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
