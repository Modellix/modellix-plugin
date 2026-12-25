# Article Illustrator Guide (`article-illustrator`)

Use this mode when the user wants **several** pictures placed through an article,
blog post, essay, or newsletter (为文章配图). One picture inside that set may be
an infographic, scene, or diagram; the set stays in this mode.

Ask once for the article when the user names the format without the source. Do
not invent a title, section, quotation, or statistic.

## References

- `selection.md` — recommending preset or type/style/palette.
- `styles.md` — descriptions of style and palette names.
- `presets.md` — details when a preset is chosen.
- `prompt-shape.md` — prompt structure before writing.

## Workflow

1. **Copy surviving facts.** Keep names, numbers, and quotations the article
   contains. Drop credentials and secrets. Add no outside claims.
2. **State 2–5 core points** and mark sections where a picture adds value beyond
   the text. Skip transitions and repeated points. Turn metaphors into their
   underlying idea (a bottleneck is a narrow gate, not a glass bottle, unless
   the article is about bottles).
3. **Recommend open choices** with a one-line reason from the article:
   - preset, OR type + style + optional palette
   - density (defaults to `per-section`, one per major section, max **6**; exceed
     6 only when the user names a higher count and note each picture is a
     separate generation)
   - aspect (defaults to `16:9`; alternatives: `1:1`, `4:3`)
   - on-image language (follows article unless user names another)
4. **Confirm once.** Leave every prompt empty until open choices are confirmed.
   Return the recommendation, core points, and section anchors first.
5. **Keep consistency:**
   - For `mixed`, each illustration keeps its own type while style, palette, and
     aspect stay locked across the set.
   - For recurring figures, write one appearance lock (role, age range, face,
     hair, costume, 2–3 color names) and repeat it in every prompt that includes
     that figure. Do not add a character sheet unless asked (a comic needing a
     sheet belongs to `comic` mode).
6. **Write one prompt per illustration in article order.** Name the section it
   follows. Quote only needed labels; prohibit extra captions, logos,
   watermarks, or claims.

Do not rewrite the article. Insert Markdown image links only when requested, and
only after the images exist. Name reference image paths with usage `direct`,
`style`, or `palette`.

## Brief template

```text
Article illustration brief
- Article / core points:
- Preset or type / style / palette:
- Density / count:
- Aspect:
- On-image language:
- Style lock:
- Figure lock: none | description
- References: none | path / usage
- Illustrations: N. section / purpose / exact labels / prompt
- Next step: stop after prompts | pass prompts to modellix-design in order
- Model: <only a slug the user already named | omitted>
```

## Revision

- Garbled or invented words → shorten quoted labels.
- Literal metaphor → restate the underlying idea.
- Unsupported number or quote → delete it.
- Style drift → restate the same style lock.
- Figure drift → restate the figure lock.
