---
name: skill-creator
description: "Use for Skill Creator workflows. Develop reusable agent skills with focused instructions, clear input and output contracts, and validation examples."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Skill Creator

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Define skill scope.
2. Draft reusable instructions.
3. Construct representative tests.
4. Refine documentation and limitations.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Write a reusable SKILL.md for summarizing my meeting notes. Include when to invoke it, the expected output, and a sample input.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
