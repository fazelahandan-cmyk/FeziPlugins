---
name: persian-type-studio
description: "Use for Persian Type Studio workflows. Plan Persian typography, RTL text layouts and font choices for publication and digital design."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Persian Type Studio

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inspect language and font needs.
2. Choose licensed fonts.
3. Check shaping and line breaks.
4. Export reviewed typography assets.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Make my heading «نسخه FEZI v2.1 مي آيد» right-to-left in HTML. Keep the product name and version readable, and give me a small CSS example.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
