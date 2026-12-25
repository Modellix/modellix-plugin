# Cover Image Guide (`cover-image`)

Use this mode when the user wants **one** illustrated cover for an article, blog
post, essay, or newsletter, with no named social-network placement.

Ask once for the source when the user names the format without the article. Do not
invent a title or a claim.

## References

- `selection.md` — choosing the six dimensions from the source.
- `types.md`, `palettes.md`, `renderings.md` — vocabulary for each dimension.
- `prompt-shape.md` — flat-image prompt structure before writing.

## Workflow

1. **Copy the title from the source.** Keep product names in original spelling.
   Drop credentials and secrets. Do not invent a second title, price, or statistic.
2. **Recommend open dimensions** with a one-line reason from the source:
   - type
   - palette
   - rendering
   - text level (`none`, `title-only`, `title-subtitle`, `text-rich`)
   - mood
   - font
   - aspect (defaults to `16:9`; alternatives: `2.35:1`, `1:1`, `3:4`)
   - on-image language (follows source unless user names another)
3. **Confirm once.** Any dimension the user named counts as confirmed. Ask once
   for the open set and leave the prompt empty until confirmed (`"Use the
   recommendation"` confirms all).
4. **Quote only allowed text.** `title-only` = title. `title-subtitle` = title +
   one short source line. `text-rich` = at most two short labels (if it needs a
   diagram, switch to `infographic` mode). `none` = no words in the image.
5. **Write one flat-image prompt.** Describe type, palette, rendering, mood, and
   font in ordinary visual language. Instruct the model to copy quoted text and
   add no captions, logos, watermarks, or extra claims. People, when needed, are
   simplified figures in that rendering, not photographs.

Name any user-supplied reference image path with usage `direct`, `style`, or
`palette` and describe concrete elements to keep.

## Brief template

```text
Cover brief
- Title:
- Type / palette / rendering:
- Text / mood / font:
- Aspect:
- On-image language:
- Exact text:
- References: none | path / usage
- Prompt:
- Next step: stop after prompt | pass the prompt to modellix-design
- Model: <only a slug the user already named | omitted>
```

## Revision

- Wrong or invented title → quote the source title again.
- Garbled words → shorten quoted text or drop to a lower text level.
- Wrong reading of the article → restate the confirmed type and metaphor.
- Too little air → restate whitespace for that type.
- Photographic face → restate simplified figures in the confirmed rendering.
