---
description: Plan execution-ready prompts, briefs, storyboards, or shot lists across Modellix scenarios without generating media.
argument-hint: [scenario, source, product, character, or prompt idea]
disable-model-invocation: true
---

Plan a media generation brief for Modellix. Request: $ARGUMENTS

Follow `skills/modellix-planning/SKILL.md`.

1. If `$ARGUMENTS` is empty, ask which scenario and source/subject the user
   wants to plan. Do not invent a subject, article, product, or character.
2. Route to the matching mode guide under `skills/modellix-planning/references/`
   and confirm open choices before drafting prompts.
3. Stop after returning the mode's complete brief. Do not submit a generation
   task or recommend a model slug.
4. If the user later asks to generate the assets, pass the finished prompts to
   `skills/modellix-design/SKILL.md` in the brief's order.
