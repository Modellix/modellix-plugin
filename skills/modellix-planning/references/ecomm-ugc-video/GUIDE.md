# Ecommerce UGC Video Guide (`ecomm-ugc-video`)

Use this mode when the user wants a vertical creator-style ecommerce video that
feels phone-filmed: talking-head review, unboxing, try-on, haul, listicle, or
TikTok/Reels/Shorts shop ad (带货口播 / UGC).

Ask once for the product when the user names the format without the item. Do not
invent a product, price, review count, wear-time, or performance/medical claim.

## References

- `patterns.md` — choosing the UGC narrative pattern.
- `shot-prompts.md` — shot-level prompt shape before writing.

## Workflow

1. **Copy product facts verbatim.** Keep every name, material, color, and claim
   the user supplied. Drop credentials and secrets. Add no unstated claims.
2. **Confirm missing choices together once:** pattern (pick from `patterns.md`),
   spoken language (follows audience; brief stays in English), length, and cast.
   Give a recommended default and one-line reason for each open choice.
3. **Ask once if a product still exists.** If so, list its path in the brief and
   note that `modellix-design` should pass it as an input image on every shot.
4. **Plan shot count and aspect:**
   - Default aspect: `9:16` unless user names another.
   - `15s` = 4 shots; `30s` = 6 shots.
   - Listicle = 1 shot per item named + hook + close (length must fit count).
5. **Write one prompt per shot.** Repeat the exact cast lock in every prompt.
   Quote one spoken line per shot. Tell the model to leave captions, logos,
   watermarks, and writing on the package out of the frame.
6. **Separate on-screen captions.** List short 1–2 line captions separately for
   `modellix-ffmpeg` to burn after all shots are downloaded.

Leave shot prompts empty until pattern, spoken language, length, and cast are
confirmed.

## Brief template

```text
Ecomm UGC brief
- Market / spoken language:
- Placement / aspect:
- Length:
- Pattern:
- Cast lock:
- Product facts:
- Reference images: none | paths the user supplied
- Shots:
  1. Role / duration / spoken line / prompt
- On-screen captions: exact lines, for modellix-ffmpeg after download
- Next step: stop after brief | pass each shot prompt to modellix-design
- Model: <only a slug the user already named | omitted>
```

Handoff: one shot = one generation in `modellix-design`. After download,
concatenation and caption burns belong to `modellix-ffmpeg`.

## Revision

- Wrong claim → quote user's fact again and drop the invented one.
- Text on package or misspelled in-frame caption → repeat no-writing rule and
  keep captions in the `modellix-ffmpeg` list.
- Different person or room → paste the same cast lock again and regenerate that shot.
- Too many beats in one clip → split the extra action into the next shot.
