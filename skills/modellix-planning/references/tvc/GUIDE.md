# TVC Guide (`tvc`)

Use this mode when the user wants a cinematic product commercial, brand film, or
polished 15s/30s spot (product commercial or brand film) for any product category.

Ask once for the product when the user names the format without the item. Do not
invent a product, price, slogan, rating, or efficacy claim.

## References

- `selection.md` — choosing structure, length, aspect, and person presence.
- `patterns.md` — what each commercial structure does.
- `shot-shape.md` — shot prompt structure before writing.

## Workflow

1. **Copy surviving product facts.** Keep category, shape, material, color, and
   user-supplied claims. Drop credentials and secrets.
2. **Recommend open choices** with a one-line reason based on the job of the spot:
   - structure
   - length (default `15s`)
   - aspect (default `16:9`; use `9:16` for vertical/social cuts)
   - whether a person appears
3. **Confirm once.** Leave every shot prompt empty until structure, length,
   aspect, and person presence are confirmed.
4. **Build locks:**
   - **Product lock**: category, shape, material, and color in the user's words.
   - **Person lock** (if present): age range, face, hair, clothes, and 2 color
     names. Use an original person — never a celebrity or copyrighted character.
   - Repeat both locks in every shot that contains them.
5. **Write one prompt per shot in film order.** A `15s` spot = 5 shots. The last
   shot is a slow product hold unless the confirmed structure ends on the person
   with the product. Each shot = one action + one camera move. Prohibit captions,
   logos, watermarks, and writing on the package.
6. **Separate end line and music:**
   - User-supplied end line → list beside the last shot for `modellix-moviepy`
     after download (never inside a generation prompt).
   - Music mood → list in brief only, not inside picture prompts; pass a
     separate audio description to `modellix-design` only if asked for a soundtrack.

If a product still is supplied, list its path with usage `direct` on every shot
showing the product.

## Brief template

```text
TVC brief
- Product facts:
- Structure:
- Length / shots / aspect:
- Person: none | lock
- Product lock:
- Reference images: none | path / direct
- Music mood: omitted | words, not a picture prompt
- Shots: N. role / duration / prompt
- End line: none | exact words, for modellix-moviepy after download
- Next step: stop after prompts | pass shot prompts to modellix-design in order, then concatenate with modellix-ffmpeg
- Model: <only a slug the user already named | omitted>
```

Handoff: one shot = one video generation in `modellix-design`. After download,
concatenation belongs to `modellix-ffmpeg`; an end line belongs to `modellix-moviepy`.

## Revision

- Invented claim or slogan → delete and restate user's facts.
- Letters on package or frame → repeat no-writing instruction.
- Product shape/color drift → restate product lock; require product still as `direct`.
- Person drift → restate person lock.
- Too many actions in one shot → move extra action to the next shot.
