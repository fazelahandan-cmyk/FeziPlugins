---
name: fezi-cloudflare-manager
description: "Use for FEZI Cloudflare Manager workflows. Document Cloudflare DNS, Workers, domains and deployment workflows with least-privilege configuration and rollback."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Cloudflare Manager

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inventory authorized zones and projects.
2. Inspect DNS records and worker configuration.
3. Prepare reviewed changes.
4. Verify deployment and rollback readiness.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> My www.example.org has both an A and a CNAME record. Explain the conflict and draft a change, verification, and rollback plan.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
