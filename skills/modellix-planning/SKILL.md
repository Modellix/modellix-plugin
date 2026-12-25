---
name: modellix-planning
description: Plan high-density prompts, visual briefs, storyboards, and shot lists for Modellix media generation across scenarios. Use this skill whenever the user wants help planning or engineering prompts for a poster, banner, product shot, packaging concept, UI mockup, icon/sprite set, image edit, social card/thumbnail/carousel (Xiaohongshu, WeChat, Weibo, Douyin, Bilibili, X, Instagram, LinkedIn, YouTube, TikTok, etc.), article/blog/newsletter cover (文章封面/封面图), in-article illustration set (为文章配图), infographic or visual summary (信息图/可视化总结), casting board or turnaround lookbook (选角图/定妆照), knowledge/educational/biography/four-panel comic (知识漫画/四格漫画), vertical ecommerce UGC video (带货口播/unboxing/try-on), or cinematic product TVC/brand film (商品广告片/TVC). Route to the matching scenario guide, confirm open choices before drafting prompts, then hand execution to modellix-design. Skip requests that already supply a finished prompt and only want it run, CLI/auth/task/download troubleshooting, and edits of files already on disk.
license: MIT
compatibility: No external tools required; pairs with the modellix-design skill for generation execution, and with modellix-ffmpeg or modellix-moviepy for local video post-production after shots are downloaded.
metadata:
  author: Modellix
  version: "1.0.0"
  modellix-hermes-tags: planning,prompt-engineering,visual-design,storyboard,video,modellix
---

# Modellix Planning

Turn a creative idea, source document, character, or product into an execution-ready
brief and prompt set. This skill is the **scenario-planning layer**. `modellix-design`
is the **execution layer**.

All planning scenarios share one skill so new scenarios can be added under
`references/<mode>/` without multiplying top-level skills. Load only the reference
files for the active scenario.

## Core boundary

These rules apply to every scenario:

- Do not submit, poll, download, authenticate, or inspect model schemas here.
- Do not run the Modellix CLI.
- Do not recommend a model, a provider, or a slug. Catalogs change quickly; leave
  `Model` blank unless the user already named a slug.
- Never drop secrets into prompts or briefs: strip credentials, tokens, and keys
  from source text.
- Never invent facts the source or user did not supply (titles, prices, ratings,
  dates, statistics, quotations, specifications, medical claims, slogans,
  real celebrities, or copyrighted characters). Use intentional blanks or ask once.
- This skill does not upload files. When the user supplies reference images, name
  each path and its role (`direct`, `style`, `palette`, or `layout`) in the brief;
  `modellix-design` decides which schema field receives them.
- Never promise automatic extraction, transparent PNGs, SVG/HTML output, or painting
  corrected text over a generated bitmap. Fix bad copy by shortening quoted text
  and regenerating.

## Fast-pass exits

Skip planning when another skill owns the request:

- The user already supplied a complete prompt (or finished shot/page prompts) and
  only asked to run it → pass directly to `modellix-design` in order.
- The request is credentials, CLI syntax, model schemas, task status, or downloads
  → `modellix-design`.
- The request is concatenation, trimming, reframing, transcoding, or subtitle-file
  burns on files already on disk → `modellix-ffmpeg`.
- The request is titles, lower thirds, overlays, or timed voiceover compositing on
  files already on disk → `modellix-moviepy`.
- The user wants an avatar or profile banner for a social network → say those
  placements are outside this skill and ask which content card they want instead.

## Route to the right scenario

Pick the single best mode from the table below, then read **only** that mode's
`GUIDE.md` and the specific reference files it points to.

| Scenario | Typical user intent / keywords | Guide | Brief | Post-generation handoff |
|---|---|---|---|---|
| `prompt-engineering` | Poster, banner, product shot, packaging, UI mockup, icon/card/sprite grid, single illustration, T2I/I2I prompt rewrite or edit | `references/prompt-engineering/GUIDE.md` | `Image brief` | `modellix-design` |
| `social-card` | Named social network card, cover, thumbnail, or carousel (Xiaohongshu, WeChat, Weibo, Douyin, Bilibili, X, Instagram, LinkedIn, YouTube, TikTok, etc.) | `references/social-card/GUIDE.md` | `Social card brief` | `modellix-design` |
| `cover-image` | One article, blog, essay, or newsletter cover with no named social network (文章封面 / 封面图) | `references/cover-image/GUIDE.md` | `Cover brief` | `modellix-design` |
| `article-illustrator` | Set of illustrations placed through an article, post, or newsletter (为文章配图) | `references/article-illustrator/GUIDE.md` | `Article illustration brief` | `modellix-design` (in order) |
| `infographic` | Single structured infographic, visual summary, comparison, sequence, funnel, cycle, layers, hub, or metric board (信息图 / 可视化总结) | `references/infographic/GUIDE.md` | `Infographic brief` | `modellix-design` |
| `casting` | Casting sheet, talent board, turnaround lookbook (选角图 / 定妆照) | `references/casting/GUIDE.md` | `Casting brief` | `modellix-design` |
| `comic` | Knowledge, educational, biography, tutorial, concept comic, or four-panel strip (知识漫画 / 教育漫画 / 四格漫画) | `references/comic/GUIDE.md` | `Comic brief` | `modellix-design` (sheet → cover → pages) |
| `ecomm-ugc-video` | Vertical phone-style ecommerce review, talking-head, unboxing, try-on, haul, listicle, shop ad (带货口播 / UGC) | `references/ecomm-ugc-video/GUIDE.md` | `Ecomm UGC brief` | `modellix-design` → `modellix-ffmpeg` |
| `tvc` | Cinematic product commercial, brand film, 15s/30s spot (商品广告片 / TVC) | `references/tvc/GUIDE.md` | `TVC brief` | `modellix-design` → `modellix-ffmpeg` / `modellix-moviepy` |

### Disambiguation rules

When two scenarios could both match, apply these precedence rules:

1. **Named social network (static vs video)**: a static post, cover, thumbnail, or
   carousel for a named social network (YouTube thumbnail, Xiaohongshu card) goes
   to `social-card`, not `cover-image` or `article-illustrator`. A multi-shot
   social video ad belongs to `ecomm-ugc-video` or `tvc`.
2. **One cover vs a set of illustrations**: a single blog/newsletter cover goes to
   `cover-image`; multiple pictures placed through sections go to
   `article-illustrator` (even if one picture inside the set is a diagram).
3. **Structured facts vs visual scene**: a single comparison, sequence, funnel, or
   metric board goes to `infographic`; a poster, product photo, or free-form
   editorial illustration goes to `prompt-engineering`.
4. **Comic cast sheet vs casting board vs sprite grid**: a plain character sheet
   used across pages of a comic belongs to `comic`; a standalone studio hero +
   3×3 expression grid + full-body turnaround board belongs to `casting`; a
   custom icon/card/pose/sprite grid belongs to `prompt-engineering`.
5. **Creator UGC vs cinematic commercial**: a phone-filmed review, unboxing,
   try-on, or 口播 ad belongs to `ecomm-ugc-video`; a polished brand film or TVC
   belongs to `tvc`.
6. **Already-supplied source rule**: if the user names a format with no source
   or title at all, ask once for the source before proposing options. When a
   title or topic is supplied, you may recommend visual/layout choices, while
   requesting any missing factual items instead of inventing filler content.

## Shared workflow

1. **Extract surviving facts.** Keep names, numbers, quotations, product specs,
   and character details verbatim. Strip credentials and secrets.
2. **Load the mode guide.** Read `references/<mode>/GUIDE.md` and only the
   sub-references needed for the current step.
3. **Confirm open choices once.** Any choice the user already named counts as
   confirmed. For modes with a confirmation gate, if required mode choices are
   still open, ask once for the open set together (with a recommended default
   and one-line reason per choice) and leave every prompt empty until confirmed.
   `"Use the recommendation"` confirms all recommended choices. (`prompt-engineering`
   Hybrid mode and `social-card` may draft immediately when the placement/intent
   is clear.)
4. **Write execution-ready prompts.** Keep on-image copy quoted in the audience
   language and explicit about whether text should be present or absent. Write
   natural visual language — avoid pseudo-structured headings inside the prompt
   string itself. Keep briefs in English unless the user explicitly asks otherwise.
5. **Hand off cleanly.** Return the mode's compact brief. Leave `Model` blank
   unless the user already named a slug.
   - If the user asked only for prompts/planning, stop after the brief.
   - If the original request asked to generate the assets, pass the finished
     prompts to `modellix-design` in the order specified by the mode guide. That
     skill asks for a model and owns schema validation, credentials, paid
     submission, waiting, and download.

## Revision after a generated result

Never repeat the same prompt unchanged and hope for a better output. Identify the
failed layer using the active mode's Revision section, fix that layer in a new
brief, and let `modellix-design` decide whether an existing task can be recovered
or a new paid submission is appropriate.

## Adding a new scenario

Keep the plugin's skill count stable as scenarios grow:

1. Create `skills/modellix-planning/references/<new-mode>/GUIDE.md` (plus any
   supporting reference docs or local example assets).
2. Add one row to the routing table above (and disambiguation rule if needed).
3. Update `description` keywords only if the new scenario uses terms not already
   covered.
4. Add at least one representative case to `skills/modellix-planning/evals/evals.json`.
