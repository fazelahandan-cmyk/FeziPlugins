---
name: fedika-video-editor
description: "Use for FEDIKA Video Editor workflows. Plan FFmpeg-based editing from supplied video files, with timeline, audio, captions and export settings."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEDIKA Video Editor

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inspect media properties.
2. Map edits to timeline and filters.
3. Render a test segment.
4. Export and inspect the resulting video.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Give me an FFmpeg command to cut in.mp4 from second 12 to second 27. Include the expected duration and output filename.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
