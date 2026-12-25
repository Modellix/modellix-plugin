# Social Card Guide (`social-card`)

Use this mode when the user wants a card, cover, thumbnail, or carousel for a
named social network (Xiaohongshu, WeChat Official Account, Weibo, Douyin,
Bilibili, X, Twitter, Instagram, Facebook, LinkedIn, YouTube thumbnail, TikTok,
Threads, Pinterest, Snapchat, Bluesky, Reddit, WhatsApp Status, or Telegram), or
says "social post image" even before naming the platform.

If the platform is missing, ask once which network and placement they mean. Do
not invent a platform.

If the user wants an avatar or profile banner, state that those placements are
outside this mode and ask which content card they want instead.

## References

- `platforms.md` — aspect ratios and UI chrome safe areas per network.
- `card-planning.md` — compressing long sources and planning multi-card carousels.

## Workflow

1. **Name the placement.** One placement gets its own prompt. A second network gets
   a second prompt with its own crop and line breaks. Do not tell the user to crop
   a landscape card into a portrait.
2. **Compress the source** into one claim, then one idea per card. The image
   carries the hook; the caption keeps the nuance.
3. **Pick one visual stance for the set**: editorial, systematic, photographic, or
   poster. Describe it in ordinary design language and keep it on every card.
4. **Quote exact on-image text.** Name the audience language (e.g., a Chinese
   Xiaohongshu card quotes Chinese text inside the prompt; the brief stays in
   English). Tell the model to copy those words and add no captions, logos,
   watermarks, or extra claims.
5. **Keep facts faithful.** Leave out prices, dates, and percentages the user did
   not supply.
6. **Vary carousel roles.** Change jobs across cards: hook, problem, contrast,
   checklist, evidence, quote, close — avoid repeating identical title-and-bullets
   slides.

If the user has no photo, ask once whether the card should be type-led or include
a generated scene. Keep any generated scene free of extra text.

## Safe type rules

- 9:16 story/reel/short-video cover: keep type in the middle; top, bottom, and
  right edge belong to app UI chrome.
- YouTube thumbnail: keep the lower-right corner clear for the duration badge.
- WeChat headline cover: thin band, one short line; compose the square secondary
  cover as its own separate image.
- Instagram, TikTok, or Shorts grid: crop toward the center; keep the claim in the
  center band.

Mark pixel sizes as unverified unless a current platform page was checked.

## Brief template

```text
Social card brief
- Platform / placement:
- Aspect:
- Audience language:
- Visual stance:
- Cards:
  1. Role / exact on-image text / prompt
- Next step: stop after prompts | pass each prompt to modellix-design
- Model: <only a slug the user already named | omitted>
```

Each card prompt is one finished flat image including aspect, stance, subject,
quoted text, largest line, and safe area.

## Revision

- Wrong claim → rewrite the hook.
- Extra or garbled words → shorten quoted text and repeat the copy instruction.
- Type inside app chrome → move words into the safe area.
- Inconsistent set → restate the same visual stance on every card.
- Wrong crop → write a new prompt for that placement instead of cropping.
