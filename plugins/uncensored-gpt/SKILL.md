---
name: uncensored-gpt
description: "Use for Uncensored GPT workflows. Organize creative dialogue and model selection with transparent capabilities, provider rules and user safety boundaries."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Uncensored GPT

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Choose a suitable model.
2. Define creative brief.
3. Review conversational output.
4. Apply provider and content requirements.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Rewrite “The train arrived at five” for my story in two tones, humorous and mysterious. Explain when I might choose each.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
