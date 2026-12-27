---
name: replit-websites-deployer
description: "Use for Replit Websites Deployer workflows. Plan migration of an authorized Replit website to suitable hosting while preserving dependencies and environment configuration."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Replit Websites Deployer

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Audit runtime and build instructions.
2. Check environment variable requirements.
3. Prepare target host configuration.
4. Test deployment and rollback.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> My Node app on Replit stores images in a local uploads folder. Show what I should change before moving to a host with temporary storage.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
