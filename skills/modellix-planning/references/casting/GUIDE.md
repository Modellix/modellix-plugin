# Casting Guide (`casting`)

Use this mode when the user wants one board showing the same character as a hero
portrait, a 3×3 expression grid, and a full-body turnaround (选角图 / 定妆照 /
casting sheet / talent board / turnaround lookbook).

Ask once for the character when the user names the format without the person.
Do not invent a name, age, or costume to fill an empty request.

## References

- `layout.md` — frame zoning before describing the board.
- `selection.md` — choosing rendering and matching layout example.
- `prompt-shape.md` — prompt structure before writing.
- `examples/` — studio photographic layout references:
  - `references/casting/examples/studio-board-suit.webp` (default fallback)
  - `references/casting/examples/studio-board-knit.webp`
  - `references/casting/examples/studio-board-shirt.webp`
  - `references/casting/examples/studio-board-blazer.webp`

## Workflow

1. **Copy only user-supplied identity.** Keep age range, face, hair, build, and
   costume in their words. Drop credentials and secrets. Use an original
   character — do not name real celebrities or copyrighted characters. Describe
   a historical person by era, role, and costume, not as a real photograph.
2. **Write one identity lock** using the traits the user supplied (age range,
   face, hair, build, costume, and 2–3 color names; omit or mark open any trait
   not supplied rather than inventing conflicting details). Repeat those exact
   sentences in the hero, expression grid, and turnaround zones.
3. **Recommend rendering and aspect** with a one-line reason:
   - `studio` (usual default): photographic studio, ivory ground, even soft light.
   - `illustrated`: same board in a drawing style the user named.
   - `period`: same board with costume from the named era.
   - Aspect defaults to `16:9`. If no costume was named, recommend one plain
     studio outfit and closest layout example without contradicting user input.
4. **Confirm once.** Leave the prompt empty until rendering, aspect, and any
   missing costume are confirmed.
5. **Write one board prompt.** The image contains **no letters, numbers, logos,
   or watermarks**. Describe left 3×3 headshots, center hero portrait, and right
   full-body front, three-quarter, and back views.
6. **Optional extra views:** if the user asks for separate front/side/back files,
   add one prompt per named view and keep the board (note each extra view is a
   separate generation). Cap at **4 boards** unless the user names more.

## Reference image rules

- User portrait supplied → list path with usage `direct`.
- For `studio` → also list one layout example from `references/casting/examples/`
  with usage `layout` (closest costume, else `studio-board-suit.webp`). State
  explicitly that the layout example controls **only** the board layout and studio
  light, not face, hair, age, build, or costume.
- For `illustrated` and `period` → do **not** attach a photographic example.

## Brief template

```text
Casting brief
- Character:
- Rendering:
- Aspect:
- Identity lock:
- References: none | path / direct or layout
- Board prompt:
- Extra views: none | view / prompt
- Next step: stop after prompt | pass the prompt to modellix-design
- Model: <only a slug the user already named | omitted>
```

Handoff order: board prompt first, then any extra views.

## Revision

- Face or costume drifted → restate the identity lock in every zone.
- Layout example's person leaked in → restate that the example controls only
  layout and studio light.
- Extra person, label, or number → restate the 3×3 grid, three full-body views,
  and no text anywhere.
