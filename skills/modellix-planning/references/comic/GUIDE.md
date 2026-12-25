# Comic Guide (`comic`)

Use this mode when the user wants a knowledge comic, educational comic,
biography comic, tutorial comic, concept story, or four-panel strip (知识漫画 /
教育漫画 / 传记漫画 / 四格漫画).

Ask once for the source when the user names the format without the subject. Do
not invent a title, date, quotation, or statistic.

## References

- `selection.md` — recommending style, tone, and layout.
- `styles.md` — descriptions of art style and tone names.
- `presets.md` — details when a preset is chosen.
- `storyboard.md` — page and panel prompt structure.

## Workflow

1. **Copy surviving facts.** Keep names, dates, and quotations from the source.
   Drop credentials and secrets. Add no unstated claims.
2. **State the core message in one sentence.** Decide what to keep, simplify, and
   omit. Turn concepts into props, actions, or places — not lectures.
3. **Recommend open choices** with a one-line reason from the source:
   - preset, OR art style + tone + layout
   - page count (default: cover + up to **6** story pages; four-panel strip = 1 page)
   - aspect (four-panel = `3:4`, webtoon = `9:16`, others default `3:4`)
   - on-image language (or caption language when `silent`; follows source unless user names another)
   - text level (`bubbles` or `silent`)
4. **Confirm once.** Leave every prompt empty until open choices are confirmed.
5. **Define the cast lock:** role, age range, face, hair, build, costume, and
   2–3 color names. Repeat verbatim in every page prompt. Use original characters
   (no copyrighted mascots). Describe historical figures by era, role, and
   costume in the chosen art style — never as photographs.
6. **Character sheet for multi-page comics:** when >1 page shares recurring
   characters, write a character-sheet prompt first (front, three-quarter, and a
   few expressions on a plain background). Skip for single-page / four-panel
   strips. Tell `modellix-design` to generate the sheet first and pass that saved
   image as a reference on every later page.
7. **Write one prompt per page in reading order.** Describe panel grid, action,
   and cast lock:
   - `bubbles`: quote only short lines from the source/user; prohibit extra
     titles, logos, watermarks, or claims.
   - `silent`: put no words in the image; list lines beside the page (do not
     hand those lines to `modellix-ffmpeg` or `modellix-moviepy`).

Name any user-supplied reference image path with usage `direct`, `style`, or
`palette`.

## Brief template

```text
Comic brief
- Title / core message:
- Preset or art / tone / layout:
- Pages / aspect:
- On-image language / text level:
- Cast:
- References: none | path / usage
- Character sheet prompt: omitted | prompt
- Pages: N. role / exact text / prompt
- Next step: stop after prompts | pass prompts to modellix-design in order
- Model: <only a slug the user already named | omitted>
```

Handoff order: character sheet (when present) → cover → story pages.

## Revision

- Garbled or invented words → shorten quoted lines or switch that page to `silent`.
- Character drift → restate cast lock and require character-sheet image as reference.
- Talking-heads page where forbidden → replace with a prop, action, or place.
- Photographic historical portrait → restate art style and era costume.
