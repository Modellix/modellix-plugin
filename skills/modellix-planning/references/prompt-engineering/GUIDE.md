# Prompt Engineering Guide (`prompt-engineering`)

Use this mode for posters, banners, product shots, packaging concepts, editorial
illustrations, UI mockups, slide visuals, icon sets, character/card/sprite grids,
T2I/I2I prompt rewrites, and general visual prompt engineering.

If a supplied prompt is already specific, perform at most a one-line readiness
check. Do not rewrite it merely to demonstrate this mode.

## Core principle: maximize decision density

Prompt quality is not proportional to prompt length. A strong prompt packs useful
visual decisions into each phrase.

Before writing, fill three slots:

1. **Subject** — the actual person, object, product, scene, or information.
2. **Visual system** — an established design movement, studio, brand language,
   medium tradition, or precisely described visual grammar.
3. **Medium** — poster, instruction manual, editorial illustration, packaging,
   product photograph, UI screen, icon sheet, and so on.

Prefer precise, recognizable references over adjective piles:

- Weak: "premium, minimalist, modern, professional product layout"
- Stronger: "Dieter Rams-era Braun product manual for a pocket camera"

Check that a reference's native medium fits the target. Do not invent designers,
studios, movements, brands, products, quotations, dates, or specifications; replace
unverifiable references with explicit visual attributes.

## Choose a working mode

- **Explore**: When the user has a topic but no visual direction. Offer three
  genuinely different directions (visual-system anchor, why it fits, medium +
  composition idea, main risk/cliché to avoid). Ask to choose only when the
  directions would materially change the result; if delegated, pick the strongest
  and explain in one sentence.
- **Hybrid**: For most everyday work. Lock audience, message, medium, and major
  constraints; leave secondary details to the image model.
- **Execute**: When the user already has a brand system, reference images, exact
  copy, or a defined layout. Translate faithfully without adding a competing art
  direction.

## Build the prompt

Work through these layers internally, then produce one natural-language prompt
(no `Subject:` / `Style:` / `Constraints:` headings inside the prompt string):

1. **Intent**: audience, first-read message, emotion/understanding, placement.
   Verify current platform dimensions if tools are available; otherwise state an
   aspect ratio and mark exact pixels as unresolved.
2. **Visual hierarchy and composition**: focal point and scale, placement,
   foreground/background, safe/empty space, camera angle or viewpoint, crop and
   aspect ratio.
3. **Visual system**: one strong primary anchor (optional second with a distinct
   job). Add concrete attributes for obscure references. When naming a publication
   or media brand as a visual reference, explicitly exclude its name, logo,
   masthead, and unrelated copy.
4. **Text and factual content**: follow audience language; preserve official names
   verbatim; quote exact copy; keep copy short; state whether descriptive text is
   Chinese, English, bilingual, or absent.
5. **Constraints**: target only likely failure modes (no unrelated logo/watermark,
   no extra text, preserve identity/product geometry, safe area, avoid one named
   cliché). Avoid long generic negative-prompt inventories.

## Specialized references

Read only the file needed for the task:

- `prompt-playbook.md` — mode selection, prompt patterns, and single-image workflows.
- `concept-library.md` — named visual-system anchors and medium-fit checks.
- `batch-grids.md` — icon sets, character sheets, card sets, or sprite sheets.
- `failure-modes.md` — diagnosing and repairing failed generated results.

For **I2I**, describe what must remain unchanged before describing the change.
Assign each reference image a role: subject identity, style, composition, product,
or background.

For **UI mockups**, identify the user's decision on that screen, primary action,
and information hierarchy before visual polish.

For **coherent sets/grids**, prefer one semantic grid prompt when consistency
matters. Match canvas ratio to grid and cell ratio. Prohibit drawn grid lines,
borders, labels, registration marks, and cell numbers unless requested.

## Pre-handoff review

Verify: (1) clear intent, (2) specific three slots, (3) reference medium fits,
(4) every phrase changes a visual decision, (5) clear composition hierarchy,
(6) exact quoted copy and zero fabricated content, (7) publication/brand masthead
risk mitigated, (8) zero execution/model recommendations.

## Brief template

```text
Image brief
- Task: T2I | I2I
- Prompt: "<final natural-language prompt>"
- On-image text: <none | language and exact copy>
- Aspect/size: <verified value | requested value | unresolved>
- Reference images: <none | paths/URLs with roles>
- Model: <only a slug the user already named | omitted>
- Next step: <stop after prompt | pass to modellix-design for execution>
```

## Revision

Identify the failed layer and rewrite only what addresses it:

- wrong idea or emotion → revise intent
- weak hierarchy or crop → revise composition
- generic look → replace or clarify the visual-system anchor
- incorrect text → reduce and foreground exact copy
- unwanted masthead/watermark → remove the risky name or add a narrow exclusion
- identity/product drift → strengthen preservation instructions and reference roles
- overloaded image → remove secondary elements

## Attribution

The decision-density, named-reference, and failure-diagnosis approach is inspired
by [alchaincyf/huashu-gpt-image](https://github.com/alchaincyf/huashu-gpt-image)
(MIT). This mode is an English, Modellix-oriented methodology layer; it is not a
fork and is not tied to GPT-image-2.
