# Infographic Guide (`infographic`)

Use this mode when the user wants **one** image that explains a source: a
comparison, sequence, funnel, cycle, stack of layers, hub, metric board, or set
of peer modules (信息图 / 可视化总结).

Ask once for the source when the user names the format without content. Do not
invent facts or statistics.

## References

- `structures.md` — choosing the information structure.
- `prompt-shape.md` — flat-image infographic prompt structure.

## Workflow

1. **Copy surviving facts.** Keep every number, name, and quotation. Drop
   credentials and secrets. Do not add unstated statistics.
2. **State one purpose:** what the viewer should understand at a glance.
3. **Split the source into sections.** Each section has a short headline, exact
   text, and visual role (e.g., bar, step, or spoke).
4. **Offer 2–3 fitting structures**, each with a one-line reason. Confirm open
   choices once: structure, aspect (defaults to `16:9` or `4:5` for vertical
   feeds), and on-image language (follows source unless user names another). A
   structure the user named counts as confirmed. Leave the prompt empty until
   open choices are confirmed.
5. **Write one flat-image prompt.** Quote exact words, state which line is
   largest, and describe where each section sits. Instruct the model to copy
   quoted text and add no labels of its own.

Do not ask for SVG, HTML, or a second pass painting text onto the bitmap. Fix
crowded copy by shortening quoted labels and regenerating.

## Brief template

```text
Infographic brief
- Purpose:
- Structure:
- Aspect:
- On-image language:
- Sections:
  1. Role / exact text / visual role
- Prompt:
- Next step: stop after prompt | pass the prompt to modellix-design
- Model: <only a slug the user already named | omitted>
```

## Revision

- Wrong or extra number → quote the source figure again and forbid inventing one.
- Garbled label → shorten quoted text and repeat the copy instruction.
- Wrong reading order → restate confirmed structure and section placement.
- Too much text → move nuance out of the image and keep short labels.
