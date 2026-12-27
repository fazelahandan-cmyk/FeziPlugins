---
name: fezi-ai-shorts-studio
description: "Use for FEZI AI Shorts Studio workflows. Plan short-form social video production with narrative beats, clip selection, captions and platform-specific export requirements."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI AI Shorts Studio

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Develop a short storyboard.
2. Choose licensed source media.
3. Prepare captions and cuts.
4. Review vertical exports.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Plan a 20-second short for my bookstore in three shots. Give me timing, narration, and captions.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
