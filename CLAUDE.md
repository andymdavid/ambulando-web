# Ambulando website

Astro 5, static. Dev server: `npx astro dev --port 4380` (port 4321 is a different project; never stop it).
The site is dark by default (Andy, Dec 2026); light is the reader's choice in the footer's command menu (`data-theme`
on `<html>`, always set by Base's head script; a choice of light is kept in localStorage). Without script the system
decides, so write every theme rule for both cases. Tokens in `src/styles/tokens.css` come from the lab app. Inside
`@media (prefers-color-scheme: dark)` guard it with `:root:not([data-theme="light"])`, and repeat it under
`:root[data-theme="dark"]` (in components, through `:global(...)`); the same for light. Geist, neutral greys,
one violet accent. Buttons and nav links are Geist Mono.

## Working agreement

- One short-lived branch per page (`page/<slug>`). Atomic commits, pushed to origin as we go. When Andy is happy:
  merge to main with `--no-ff` and a "Merge the <X> page" commit, build, push, then delete the branch locally and
  on origin.
- Iterate on screen: after each change, screenshot it (dark and light, 1440 / 1024 / 390) and check it before
  reporting. Report what changed, plainly, and flag anything invented (copy, scenario details) and any product
  claim that isn't verified.
- Small changes when asked for small changes. Ask once if a request is ambiguous after a miss.

## Design reference for new pages (agreed Dec 2026, from Getting started and Ways of working)

Use `/learn/getting-started` and `/learn/ways-of-working` as the reference for craft; the homepage is the benchmark
for type, spacing, card heights and density, but keep the internal templates (don't migrate pages to homepage
layouts). Before building a section, open the existing component that does the same job and reuse it as it is.

- **Heroes** say the page's point at a glance and tell a small story: ProductHero with a scene on the product camera,
  e.g. moments with ground labels (time + what happens) and focus passing between them (shallow focus: one sharp and
  lifted, the rest blurred under an opaque veil). Vary the composition per page (Getting started: a line of three
  moments; Ways of working: four moments around a loop). Never a generic window plus floating cards.
- **Intros** (`SectionHead` strips): one statement, numbered. No description paragraph under it; if one is unavoidable,
  `SectionHead split`. Links go in the blocks they belong to, never in the intro.
- **Card rows** (Characteristic, IsoCards, Editorial): a row and its intro fill one screen below the nav (and any sticky
  bar), the art flexing to fill; captions held to the same number of lines and a link row reserved on every card, so
  captions and links start level. One two-tone caption per card ("**Title.** text"), no bullet lists or note boxes.
- **Card art on internal pages** is small, real product UI (conversation, task, doc, Loop card, Deck counts) sized
  `min(Npx, calc(100% - 32px))`, or Plate scenes in the Editorial style. Not the homepage's isometric plate drawings.
- **Devices**, when needed: `start/GsDevices` (MacBook Pro and iPhone at native size running the real app layouts).
- **No** radial glow behind art, no drop shadows on windows in tiles, labels above illustrations (not between art and
  caption). The app's Home screen is being redesigned: don't depict it.
- **Animation** in a scene runs on one shared timeline (each item's appearance is a point in it; the scene clears as a
  whole), never per-item staggered loops, which drift out of step. Freeze frames (`document.getAnimations()`) to check.
- **Copy**: keep it short; edit to fit the component rather than adding a layout variant. A daily briefing is proactive,
  never something the user asks for; present Chief of Staff behaviour as practices, not out-of-the-box features.

## Product pages (`/product/*`): the pattern

Built so far: `/product/agents` (Pete + Rick), `/product/agent-management` (Andy + Lara), `/product/chief-of-staff`
(Pete + Rick), `/product/work-management` (Andy + Lara), `/product/multiplayer` (both pairs: the one page whose
subject is two people with their own agents; each person only ever directs their own), `/product/shared-context`
(Pete + Rick), `/product/identity-and-permissions` (both pairs: Andy and Lara bring Pete and Rick into a project), `/product/loops`
(Andy + Lara), `/product/malleable-software` (Pete + Rick), `/product/artifacts` (Andy + Lara), `/product/custom-apps` (Pete + Rick), `/product/skills` (Andy + Lara), `/product/integrations` (Pete + Rick; How it works shows an architecture illustration instead of the app, and Editorial's `lead` slot holds Models above a two-by-two). Money on the site is in US dollars. Alternate the pair page to page. Loops is the product name for what was "Workflows and automation"
(`/product/workflows` redirects); its card treatment is `loops/LoopCard`. Copy the structure
of `src/pages/product/agent-management.astro`. Each page brief arrives with copy; use it verbatim.

1. **Hero**: `product/ProductHero` (kicker, heading, text, Get started) with a scene on the product camera. Every
   hero follows **Hero art directions** below (read it before touching any hero).
2. **How it works**: `product/StepDemo` (narrow column with heading and a clickable numbered rail; the app on
   the right). The app is `twin/AppWindow` at its real shape, in tab view (not modals), with the page's own views
   in `.tw-view` panels keyed to beats via `:global(.demo[data-step="N"])`. `beats` (ms) and `rail` (beat to
   step) let one step span several beats. Animate what explains the product (typing, a reply arriving, a
   status changing). StepDemo plays beats at 1.4× and holds each step at least 12s so it can be read; the
   rail's violet bar is the current step's progress bar.
3. **Key characteristics**: a header panel (`SectionHead n="03"`) then three `product/Characteristic` cards,
   each a small piece of real UI showing one idea. Cards size with `min(Npx, calc(100% - 32px))`.
   Columns side by side share one grid so dividers line up.
3b. **Optional editorial section** (when a brief asks for one): `product/Editorial` places two or three equally
   weighted panels (`items`, art in slots `art-0`…`art-2`) between How it works and Key characteristics, and the
   later sections renumber. Arts stand on `product/Plate` (a tilted dot-grid plate that scales itself to its
   panel); lay content out in plate coordinates.
4. **Related**: `product/Related` with `n="04"`, a header line, and four square cards:
   `items={relatedCards([...paths])}`. Descriptions live once, in `src/data/related.ts` (title + description 75–86 characters),
   so a page reads the same wherever it's linked from; a brief's Related copy updates that file, not the page.
5. **Closing CTA**: `Start`.

Page-specific pieces go in `src/components/<page>/`. Shared app styles are in `src/styles/twin.css` (prefix
`tw-`): thread, activity strip, composer, doc page, Deck columns, task rows, status marks, message menu.
Add new shared pieces there rather than per page.

## Hero art directions (Andy, Dec 2026; read before building or changing any hero)

The full standard, with mechanics, checks and a catalogue of every hero, is `private/hero-standards.md` (not committed):
read it before building or changing any hero, and use it for other graphics brought up to this bar later. Reference:
the Linear shots (premium lighting, close crops, one real control lifted). Every hero on the site has been rebuilt to
it (Dec 2026) except the two original baselines, Getting started and Ways of working, which are due a pass. Capture
tools: `private/tools/hero/` (README in `private/tools/`).

**What a scene is**
- The real product, never invented components. Open the lab view first and copy its anatomy. Not a generic card or
  panel with product-ish content: if the app doesn't have it, it doesn't go in.
- One working environment per scene (a doc, a canvas, a board, a thread, a task). Never two environments stacked
  (no doc with a board on top).
- The story is a state change in that UI on one timeline (a reply arriving, a status changing, a mention picked),
  with shallow focus: one thing sharp, the rest soft. No metaphors (floor plans, funnels, conveyors, stacks of cards).
- Each hero is its own shot: a different surface, crop, height and kind of lift from the heroes before it. Check the
  new one side by side with the built ones. Don't carry the last hero's layout into the next.
- Vary height and framing; mirror the camera on some (rotateZ(+30deg), as Identity and Skills). Keep the product camera's angles (Agent management is
  the reference; Andy, Dec 2026). For rows with marks at their far end (tables, sidebars), narrow the rows rather than
  flattening the camera, so the marks stay by their titles (Individuals' +10deg turn was the exception). Tall crops are fine. Fill the frame; don't drift into thin strips.

**What lifts**
- At most one raised element, and it must be a real product control or popover, anchored to where it comes from
  (the mention picker from a reply field, the Status menu from Status). Not a floating info card.
- A busy ground can take an opaque raised surface; a quiet ground doesn't need one.
- Raised in place: it stays over its source and doesn't move; the lit face and layered shadow do the raising.
- Detail: scenes carry real working detail (rows, names, counts, small charts), infrastructure ones included.
- Colour: greys plus the lilac accent only; no glows, coloured outlines or green.

**How raised surfaces look** (`scene.css` `.sc-lift` / `--sc-lift-shadow`)
- No outlines. The face is one shade lighter than the ground; a faint highlight on the top edge only.
- Depth from layered shadow: tight and dark at contact, wide and faint further out. Borders inside are hairlines in
  `--border`, never `--border-strong`. Chips and buttons are tonal fills, not strokes.
- Opaque (Safari ignores backdrop-filter in 3D). Reveal with clip-path, not a fade.

**Mechanics** (see Gotchas): flat scenes (`transform-style: flat`; lift h = `translate(h·0.555, −h·0.962)`), `.sc-fade`
overlay (no masks), `data-frame` marks what ProductHero centres, check dark/light, 1440/1024/390, 1x and 2x, Chrome
and WebKit, and confirm the dev server is serving the new CSS before judging a screenshot.

**Product notes**: artifacts open beside the chat, not on a canvas (production; the lab lags). Canvases hold
Excalidraw boards (brainstorming) and other blocks. The app's Home screen is being redesigned: don't depict it.

## Infrastructure and principles pages (`/infrastructure/*`)

Built so far: `/infrastructure` (Andy + Lara), which sets the template: 1 hero (ProductHero, optional `secondary`
link) with a layered plate stack, not the product heroes' app window (`infra/InfraHeroArt`, from the homepage's
Foundation stack), 2 the mechanism (StepDemo rail with a large illustration instead of the app; `infra/InfraArch`:
parts laid flat, fine rounded connection lines, the active route carrying a flowing dash), 3 why it matters (Editorial, three panels),
4 practical choices (Editorial, two panels), 5 related principles (Related, five across), 6 Start. More explanatory
than product pages, never technical documentation. NStack: MIT, github.com/humansinstitute/nostr-stack. Also built: `/infrastructure/privacy` (both pairs, as on Identity and permissions; no encryption claims, since workspace encryption is still a pilot), `/infrastructure/data-ownership` (Pete + Rick), `/infrastructure/independence` (Andy + Lara), `/infrastructure/self-hosting` (Pete + Rick; `Faq` takes `items` and a lead slot), `/infrastructure/open-source` (Andy + Lara; its hero is the one exception, a code viewer open on real NStack source). Infrastructure-page heroes use the product heroes' camera on a plain base (no app window), per Andy, and follow
Hero art directions (lighting, one raised part, a timeline); `/infrastructure` is rebuilt: the stack as flat plates
lifted by the camera's offset, focus passing down it with one request; `/infrastructure/privacy` is rebuilt: NStack's
records as a table on a mirrored camera, Q4 finance's panel raised beside its row with access levels and an access log
(pills beside names, not at the row's end); `/infrastructure/data-ownership` is rebuilt: Pete's knowledge as
large counts with a year of growth bars and an arriving feed, the ownership card raised in the header; `/infrastructure/independence` is rebuilt: Andy's
work on a mirrored camera, Lara's model card raised as the provider changes; `/infrastructure/self-hosting` is rebuilt: Pete's server as a
violet zone raised off the ground (per Andy), its log filling in, Rick raised outside it; `/infrastructure/open-source`
is rebuilt: NStack's auth.ts read in the source view, then the MIT licence raised from the tree's LICENSE row. Andy
wants infrastructure heroes as detailed as the product ones (Privacy and Data ownership had a second pass for it).
`/learn/workshops`' hero is rebuilt too: the live session's screen share on the product camera, Rick's reply raised;
no green in the call (lilac for Sharing, no border on the shared screen), per Andy.

## Solutions pages (`/solutions/*`)

Solutions is two pages only (Dec 2026): `/solutions/individuals` and `/solutions/teams` (`/solutions/small-teams`
redirects). Built: `/solutions/individuals` (Pete + Rick), which sets the template, and `/solutions/teams` (both pairs
plus Sam and Sam's agent Ivy, initials avatars `sam-initials.svg` / `ivy-agent.svg`). The template: situations and examples of work ahead of
capabilities. 01 ProductHero with a MiniWindow scene (`more` adds scopes, `selected="Home"` selects Home), 02 How it
works (StepDemo + AppWindow; Home is Deck across the workspace, `.tw-drawers` for Agents / Apps / Canvases / Pinned),
03 two types of work (Editorial on Plates, matching Work management and Loops), 04 use cases (Editorial with four
items and `flat`: flat product surfaces that grow to fit), 05 why Ambulando (three Characteristic cards with links),
06 Related, 07 `Start` exactly as on the homepage (Andy: the same blocks on every page).

## Learn pages

`/learn/workshops` is the Working with AI Agents course (was Chief of Staff Foundations at ambulando.io/courses/...,
which now redirects here), with its enrol form at `/learn/workshops/enrol` (not wired up until launch). Cohort details
live once in `src/data/cohort.ts` (AUD, as published; `open: false` switches to an expression of interest).
Facilitators: Pete Winn and Andy David. Participants in its illustrations: Sam + Ivy, Maya + Juno (the hero's call and the curriculum use Sam's photo, `sam-cam.webp`).
`/learn/getting-started` (Andy + his agent Phil Jackson, `phil-agent-128.png`, cropped from Andy's character sheet;
one example: Andy's studio move) is the practical onboarding page, kept light like the homepage: hero (the first
hour: three moments on the product camera, focus passing along them), 02 setup as four Characteristic blocks plus one
wide block on where the agent runs (`start/GsDevices`: a MacBook Pro and iPhone at native size running the real app
layouts), 03 organising (Characteristic blocks), 04 Learn (Related, which takes an `id`), then a close of two tall
tiles, Download and the cohort (`start/GsClose`). Intros with a statement and a description use `SectionHead split`.
No setup screens (the launch onboarding is still being refined; the lab's nsec / Tower / Autopilot flow is not the
launch flow). A guide
bar (`start/GsGuide`, desktop only) sticks under the nav in a chrome strip.

`/learn/ways-of-working` (Pete + Rick) keeps the internal templates (per Andy: the homepage is the benchmark for
proportions and quality, not a layout to migrate to): ProductHero (a working rhythm around a loop), 02 the challenges
(Editorial on Plates, as Work management), 03 practices (`IsoCards`, the Why Ambulando card layout, product UI as art,
numbered via `n`), 04 working with an AI Chief of Staff (three Characteristic cards; no Home screen, which is being
redesigned), then `Start`. Guides show only when `src/data/guides.ts` lists published ones. `Stage` and `IsoCards` are
shared homepage components (Hero/Multiplayer, Why Ambulando).

## Fidelity and accuracy

- The twin copies the lab app (`~/Coding/Ambulando-UX-Lab`, read only). Reference captures and capture tools
  are in `private/reference/lab/` and `private/tools/README.md`. Check the real UI before inventing a surface.
  Never touch `~/Coding/Ambulando` (Andy's real app).
- Product facts: the lab README and docs; NStack source is https://github.com/humansinstitute/nostr-stack.
  Wingman isn't local. Put a "Claims review" list at the top of each page file for anything unverified.
- Cast: Pete + his agent Rick, or Andy + his agent Lara. One pair per page, never mixed (Teams adds Sam + Ivy, per Andy). People round avatars,
  agents square pixel avatars (`public/people/`). Workspace "Other Stuff", scope "Ambulando", channels like
  #pricing, #launch, #design. Scenarios are concrete but plain; no one talks to themselves.

## Gotchas

- No static `filter: blur()` on parts of a tilted scene (it drew a magenta edge line in Andy's browser); soften with
  opacity. Animated focus blur on whole cards and messages is fine.
- Hero scenes are flat (`transform-style: flat`), not `preserve-3d`: some browsers drew a blurred part over a raised
  one. Parts paint in document order; a lift of h is `translate(h·0.555, −h·0.962)` on the product camera.
- Never `mask-image` a hero scene: Chrome dropped whole masked scenes at 1x density. Fade with `.sc-fade` (an overlay).
  Capture at deviceScaleFactor 1 as well as 2.
- Raised surfaces in tilted scenes stay opaque: Safari ignores `backdrop-filter` in 3D, so translucency shows what's
  underneath sharp. Reveal them without fading where possible (clip-path), and check heroes in WebKit too
  (Playwright `webkit`), not only Chrome.
- The dev server sometimes serves stale component CSS. Check with
  `curl -s 'localhost:4380/src/components/<path>.astro?astro&type=style&index=0&lang.css' | grep <new rule>`;
  if missing, kill only the PID on 4380 (verify it's this project's `astro dev`), `rm -rf node_modules/.vite`,
  restart.
- Keyframe names are global across a page (Astro doesn't scope them): prefix a component's keyframes (e.g. `idh-`), or a
  same-named animation elsewhere on the page wins.
- Markup injected with `set:html` doesn't get the component's scoped styles: style it with `:global()` under a
  scoped parent. Shared stylesheets already use some short class names (`.ln` in mock.css): check before reusing one.
- A shared `animation:` shorthand on a deep selector (`.a .b > *`) can outrank later per-item `animation-name`
  rules once Astro adds its scope attributes; keep the shared rule shallow and check names with getComputedStyle.
- Shared stylesheets own some generic class names (`.new`, `.on`, `.ln`): a scene's arriving row turned purple from a
  `.new` collision. Prefix or pick distinct names in scene components.
- Elements inside `.rise` lose filter-based hovers (the animation fixes `filter`); animate a wrapper instead.
- Grids of fixed-width cards need `minmax(0, 1fr)` columns to avoid horizontal overflow.
- Unpublished pages are noindex shells; `src/data/routes.ts` holds titles and the `published` flag that also
  drives `/sitemap.xml`.
