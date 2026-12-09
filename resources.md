# Pantry

Ingredients, not a toolchain. Nothing here is installed by default — a thing gets reached for when
a study needs it.

Organised by **when you'd reach for it** during a build, not by what it is.

Everything shared for this project is recorded somewhere in this file, including the things that
didn't earn a place — those are in **Parked** at the bottom, with the reason.

---

## 1 — Finding the concept

Where to go when there's no question yet, or the question needs sharpening.

### Galleries

| Source | What it's good for |
|---|---|
| [mesh3d.gallery](https://mesh3d.gallery) | The sharpest filter for this repo's territory. ~382 hand-reviewed Three.js / WebGL sites, tagged by stack (R3F, GSAP, Babylon) and technique. Separate **Experiments** section for shader studies and particle systems. Blog carries technique breakdowns and creator interviews. |
| [inspora.design](https://inspora.design) | Curated visual design feed — dashboards, components, widgets, illustration. Filters for Web, Branding, Product, Motion, 3D, Print. Broader and flatter than mesh3d. |
| [recent.design](https://recent.design) | Similar feed, plus dedicated galleries for launch videos, OG images, app icons, app store screenshots. Also runs a design job board. |
| Awwwards [3D](https://www.awwwards.com/websites/3d/) · [WebGL](https://www.awwwards.com/websites/webgl/) · [Experimental](https://www.awwwards.com/websites/experimental/) | Go straight to these category pages, not the homepage. The general feed is mostly agency marketing sites. |

### Build queue — sites with a mechanic worth owning

Each of these has a signature interaction that could carry a study.

- **[bruno-simon.com](https://bruno-simon.com)** — drivable 3D world as a portfolio. Physics, achievements, a leaderboard circuit, visitor-left messages. Source is public: [folio-2025](https://github.com/brunosimon/folio-2025), Blender files included. The reference point everything else in this genre gets measured against.
- **[play.mint.gg/complete-shelf](https://play.mint.gg/complete-shelf)** — Three.js editorial bookshelf, drag to browse, pull a volume forward to inspect. Source: [mintdotgg/bookshelf](https://github.com/mintdotgg/bookshelf) — `ShelfEngine.ts`, `cover-art.ts` (procedural covers), `book-motion.ts` (collision-safe camera framing).
- **[silencio.es](https://silencio.es)** — agency services reframed as supermarket products. Barcode scan → running receipt → checkout.
- **[hermeus.com](https://hermeus.com)** — engine heat-shimmer distorting the headline behind it. Thematic detail used as the UI effect rather than a generic blur. Shader work; blocked on the shader gap below.
- **[lucasmartinic.com](https://lucasmartinic.com)** — pixel-art studio room that is *actually* real-time 3D with a low-fi render style on top. Proof that a deliberate constraint beats chasing fidelity.
- **[xbox.activetheory.dev/en/map](https://xbox.activetheory.dev/en/map)** — 20 years of console history as an explorable drifting map. By [Active Theory](https://atlab.io).
- **[juan.arregu.in](https://juan.arregu.in)** — Staff product designer. The mechanic is an embedded terminal: a real prompt with tab-complete and runnable commands, used as navigation. One of them, `/Agents`, serves an `agent.md`, so the site addresses machine readers as well as human ones. Painted fresco portrait header on dark brown; warm and editorial, which makes the terminal land harder by contrast.
- **[jyothishvm.com](https://www.jyothishvm.com)** — ranked third of the portfolio batch, but heavily JS-rendered and never actually read. **Needs a screenshot or an `explain-interface` pass before it can be used.**
- **[jacksonmayne.com](https://jacksonmayne.com)** — product designer and developer. Only metadata came back on fetch, so nothing is known about the interactions. **Unread — same state as jyothishvm.**

### Craft reference — study, don't rebuild

Well-made sites where the lesson is restraint, hierarchy and finish rather than a mechanic.

- **[jackentee.com](https://jackentee.com)** — art director, video-driven case studies for real agency clients. Pure visual craft, no interactive gimmick.
- **[simondoba.com](https://simondoba.com/en)** — clean freelancer site, Next.js + GSAP + Motion. Polished, conventional. A baseline for what "competent professional" looks like.
- **[aniketpawar.com](https://www.aniketpawar.com)** — developer portfolio with craft and animation demos.
- **[swamii.me](https://swamii.me)** — motion and SVG animation touches; transparent about its own influences.
- **[ripgrim.com](https://www.ripgrim.com)** — deliberately minimal, almost anti-portfolio. The study in restraint.
- **[tirumalach.com](https://tirumalach.com)** — product designer, Hyderabad, 8+ years. Conventional structure done cleanly: anchored nav, count-up stat panel, a "Puffy UI" mascot linking to a side project. Useful as a baseline, not a source of mechanics.

### Reference only — author has asked not to be rebuilt

- **[nexvyn.dev](https://nexvyn.dev)** — design engineer. Worth seeing: a pixel sheep sprite hiding an `/island` game page, and a project called *kudos* that turns GitHub stars and X followers into a celebration video. **The page carries a meta tag asking AI assistants not to reproduce or rebuild the site.** Look at it, learn from it, don't clone it.

> Worth making a habit: before a site enters the build queue, check for a stated restriction —
> a meta tag, a licence, a line in the footer. A repo built on studying other people's work
> should be the first to honour the ones who say no.

---

## 2 — Understanding how it was built

The step that builds skill, and the one easiest to skip.

- **[jakubkrehel/skills](https://github.com/jakubkrehel/skills) → `explain-interface`** — give it a live URL or a screenshot, get back how the site, effect or animation was made. Highest-leverage item here for learning. Point it at anything in section 1.
- Same repo → **`teardown`** (technical illustration as configurable SVG) and **`variant`** (build several versions of a component to compare side by side).
- **[scrolltide/ai-studio-skill](https://github.com/scrolltide/ai-studio-skill)** — nine complete shipped scroll-driven builds as readable source (481-frame scroll film storefront, parallax expedition site, WebGL face, WebGL contact footer), plus a house style guide distilled from 317 builds and scroll patterns in vanilla code. Instructions, patterns and scripts are MIT; the library builds stay © Scrolltide — readable, not republishable.
- **[mesh3d blog](https://mesh3d.gallery/blog)** — written breakdowns and interviews, when a human explanation beats a machine one.
- **[chanhdai.com](https://chanhdai.com)** — the most directly useful thing in the whole pantry for this step. A polished design-engineer portfolio whose **entire source is MIT on GitHub** at [ncdai/chanhdai.com](https://github.com/ncdai/chanhdai.com) (~2.4k stars). Next.js 16, React 19, Tailwind 4, Base UI, shadcn. Ships ~80 registry items, 51 components, 14 blocks. Details worth reading for: a ⌘K command palette, a cursor-following element, an optional click sound, a wheel picker, and a 404 page with a playable brick-breaker. A finished portfolio you can read end to end is rarer than a finished demo.
- **Open source to read rather than run:** `mintdotgg/bookshelf`, `brunosimon/folio-2025`, `ncdai/chanhdai.com`. Complete, shipped work with the source open. Rare.

---

## 3 — Choosing the direction

Palette, type, layout — before writing code.

- **[ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** — raid the data, skip the generator. 194 colour palettes, 74 font pairings, 80 catalogued UI styles, 141 UX guidelines. A lookup table when a direction needs grounding.
- **[Construct Design](https://www.tobiadonadon.com/projects/construct/design)** — 417 hand-made designs (256 React components, 102 heroes, 59 app screens). Browsing is free; code is €15/mo. Treat the free browse as a reference library.
- **[budarina.design/prompts](https://budarina.design/prompts)** — curated prompt library for generating visual assets.
- **[VaneAi888/vane-gpt-image-skills](https://github.com/VaneAi888/vane-gpt-image-skills)** — structured image-generation recipes: cinematic poster design (36 layouts), photo-to-sticker-pack, book-to-poster. Runs wherever image generation is available. Relevant whenever a study needs original imagery rather than borrowed references.

---

## 4 — Technique sources

Raid these for a specific effect mid-build.

- **Svelte component sets by Sikandar Bhide** — port the technique, not the framework:
  [sv-animations](https://sv-animations.vercel.app/magic) (aurora text, border beam, meteors, morphing text, dither shader, progressive blur) ·
  [sv-matrix](https://sv-matrix.vercel.app) (50+ dot-matrix loaders) ·
  [sv-efferd](https://sv-efferd.pages.dev) (60+ marketing blocks)
- **[rareui.com](https://rareui.com)** — free and open source. 31+ animated React components on Tailwind + Motion, one file each, installable individually via the shadcn CLI. The React/Motion counterpart to the Svelte sets above.
- **[threeui.com](https://threeui.com)** — Meng To's Three.js / WebGL library, and the best shader material in the pantry. Forked to [IamTemmy/threeui](https://github.com/IamTemmy/threeui); upstream is [MengTo/threeui](https://github.com/MengTo/threeui). MIT, 142 MB checked out (mostly assets).

  **Where the useful part lives.** `src/components/` is the catalog site's own UI — ignore it. The library is `src/shaders/`: 47 effect directories, each typically a renderer, a shader file, and a thin React wrapper. The GLSL is hand-written and commented with intent, not minified or generated — `crt/crtShaders.ts` is 115 readable lines that annotate what each analogue artefact is imitating. That is the thing worth having: shader source written by someone who could explain it.

  **Effects that map to work already queued here:** `crt` · `liquid-metal-button` · `warp-field` · `constellation-field` · `dot-matrix` · `semantic-bloom` · `data-pixel-arc` · `predictive-arc` · `energy-orb` · `laser` · `uplink-loader`.

  **Caveats.**
  - **Pro is not in the repo** — $299 lifetime or $199/year, delivered through an authenticated CLI. Pro and Beta modules are filtered out before the public source is generated. The fork holds the Community half, which is the half the licence covers.
  - **A fork preserves source, not previews.** Catalog thumbnails load from threeui.com and are explicitly not redistributed.
  - **`src/shaders/bookshelf/` is generated from the complete-shelf project** — the same build that's in this pantry's queue via [mintdotgg/bookshelf](https://github.com/mintdotgg/bookshelf). It's a 4,241-line build artefact marked do-not-edit, and ThreeUI's third-party notices don't mention it. Read the original repo instead: cleaner source, unambiguous licence.
  - **Using it teaches nothing; reading it might.** Their own docs say the components expose variants and controls, and going past those means editing the source. Study material, not a shortcut.
  - Several unrelated projects are called `three-ui`. The one meant here is `MengTo/threeui`.
- **[glassen](https://glassen.mintlify.site/)** — elastic glass as an npm library: pull, stretch and reshape refractive lenses over live content. Rust drives the geometry and spring motion, WebGL 2 does the refraction. Supports SVG paths and masks as lens shapes, images / DOM / GPU textures as sources, and nested scenes with rigid-body physics. Ships a `SKILL.md` agent guide alongside the human docs. The nearest thing in the pantry to the hermeus heat-shimmer problem — same family of trick, packaged.
- **[sumukh.art](https://www.sumukh.art)** — portfolio whose "Moods" section is really a collection of 14 text-effect studies: Text Tear, Liquid Morph, Paint Drip, Metallic Glow and more. Next.js, React, Three.js, Motion. Also carries a drag-a-rod physics toy in the footer. Go for the text effects — that's a category nothing else here covers.
- **[scroll-world](https://github.com/oso95/scroll-world)** — scroll-driven camera flight through 3D scenes. Generates video assets via paid APIs, roughly $27 for a 6-scene page. Read the `scrub-engine.js` approach; don't necessarily run it.
- **[archify](https://github.com/tt-a1i/archify)** · **[diagram-design](https://github.com/cathrynlavery/diagram-design)** — self-contained interactive HTML/SVG diagrams, for when a study needs to *explain* a system rather than decorate one. diagram-design's own rules are worth stealing outright: one accent colour, 1px hairlines, no shadows, coordinates on a 4px grid.
- **[ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template)** — rebuilds a site from its URL as a Next.js app. Legitimate use is the one its README names: learning how a production site achieves a layout or animation. Not for passing work off as your own.
- **[zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides)** · **[beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates)** — when a study needs to be *presented* rather than browsed.
- **[stitch-skills](https://github.com/google-labs-code/stitch-skills)** — Google Stitch's skill library (code-to-design, design systems, Remotion walkthrough videos). Requires their MCP server configured; heavier setup than the rest.

---

## 5 — Making the assets

For when a study needs geometry, a rig or a video that doesn't exist yet. This is the stage that
killed the exosuit build: the design needed a real 3D model, paid generators were gated, and
hand-written primitives read as Minecraft. These are the ways out.

### Geometry from code — no GPU, no licence, no generator

- **[CadQuery](https://github.com/CadQuery/cadquery)** — the unblock. Parametric 3D CAD as short Python scripts, built on the OpenCASCADE kernel, **runs headless with no GUI**. You describe a part roughly the way you'd describe it aloud — `box`, `fillet`, edge selectors like `edges("|Z")` — and it stays parametric, so dimensions become inputs. Exports STEP, DXF, STL, VRML, AMF, 3MF. Apache-2.0, 6.2k stars. This runs in a sandbox today: original geometry, authored rather than borrowed.
- **[OpenSCAD](https://github.com/openscad/openscad)** — the same idea with its own language, working like a 3D compiler: write a script, it renders the model. Constructive solid geometry plus extrusion of 2D outlines. Reads DXF, reads and writes STL and OFF. Aimed at mechanical parts, explicitly not artistic modelling. 10.2k stars.

### Driving Blender

Both need Blender installed locally — reachable from a session linked to the Mac, not from the cloud sandbox alone.

- **[rust-blender-mcp](https://github.com/EL4CTEO/rust-blender-mcp)** — an MCP server in Rust exposing 26 typed tools for modelling, materials, UVs, baking, animation, rendering and export, so an agent rarely has to write Python. Each change is transactional: one undo step, a scene diff in the reply, rollback on failure. Guarded Python `exec` that can be switched off, plus a `doctor` command. Blender 4.2+, Apache-2.0. Only 9 stars — very new, treat as unproven.
- **[claude-blender-skills](https://github.com/mromidev/claude-blender-skills)** — three complete film workflows (night FPV drone shot with physics and generated sound, an ultra-realistic forest drive, a 20-second snowy night story film), each the actual scripts behind the author's videos. MIT, 206 stars. Needs Blender 4.4+, a GPU for Cycles (theirs was an RTX 5070), Python 3, ffmpeg, numpy and scipy. Assets are your own or CC0 from Poly Haven.

### Rigging and motion capture

- **[UniRig](https://github.com/VAST-AI-Research/UniRig)** — SIGGRAPH 2025 automatic rigging: hand it a mesh, get back a predicted skeleton and per-vertex skinning weights from an autoregressive transformer, for humans, animals or objects. In: `.obj` `.fbx` `.glb` `.vrm`. Out: `.fbx`, mergeable into a rigged `.glb`. MIT, 2.5k stars. **Needs a CUDA GPU with 8GB+ VRAM — not runnable on the Mac.**
- **[Motion2MixamoRig](https://github.com/MaxLiu22/Motion2MixamoRig)** — transfers movement from a video, or a pose from a photo, onto a Mixamo-rigged character. Outputs a skinned `.glb` plus motion data and a self-intersection report. Apache-2.0 code, 2.2k stars. **Licence trap: it needs SMPL-X, which is MPI-gated, non-commercial by default, and must not be redistributed.** Slow on CPU — 8–15 minutes for a 30-second clip, roughly double with hand detection.

### Processing, conversion, inspection

- **[assimp](https://github.com/assimp/assimp)** — the universal adapter. Imports 40+ 3D formats into one in-memory structure (FBX, COLLADA, glTF, STL, 3MF, IFC and more), exports a smaller set, and post-processes meshes: normals, tangents, triangulation, duplicate-vertex removal. Modified 3-clause BSD, so it links statically. Bindings across C#, Python, JS/Node, Rust and others. 13.2k stars. This is the piece that gets CadQuery output into something Three.js can load.
- **[Open3D](https://github.com/isl-org/Open3D)** — 3D data structures and algorithms, scene reconstruction, surface alignment, PBR rendering, GPU acceleration, and ML hooks into PyTorch and TensorFlow. C++ and Python. 14.2k stars.
- **[PyVista](https://github.com/pyvista/pyvista)** — NumPy-native mesh analysis and plotting: clip, slice, threshold, smooth, then render from a script, a notebook or CI. Ships a CLI for plotting, format conversion and mesh validation. MIT, 3.8k stars. The lighter choice when the job is "look at this mesh and check it."
- **[glTFast](https://github.com/Unity-Technologies/com.unity.cloud.gltfast)** — Unity's glTF import/export library, Apache-2.0, 127 stars. **Only relevant if a study goes to Unity** — irrelevant for web work, where Three.js loads glTF directly.

### Video and recording

- **[Remotion](https://github.com/remotion-dev/remotion)** — videos written as React components, rendered via Node, Lambda, Vercel or in-browser. 78.4k stars. **Not plain open source: it carries a special licence and some uses require a company licence.** Read `LICENSE.md` before anything that isn't personal.
- **[VHS](https://github.com/charmbracelet/vhs)** — terminal sessions as GIF, MP4, WebM or PNG frames, scripted in a `.tape` file (`Type`, `Enter`, `Sleep`, `Set`). Needs `ttyd` and `ffmpeg`. MIT, 21k stars. Direct use here: recording a build or CLI step for a study README, instead of pasting a wall of terminal output.

---

## 6 — Checking the work

The step that catches "why does this look cheap" before it ships. Maps directly onto points 3 and 5
of the operating rule.

Section 5 above is where an asset gets made; this is where the finished page gets judged.

### Verification tooling

- **`scripts/scrollshot.mjs`** from [scrolltide/ai-studio-skill](https://github.com/scrolltide/ai-studio-skill) — Node + Playwright, captures the page at 0 / 25 / 50 / 75 / 100% scroll on desktop and phone, and flags a pinned stage that has stopped moving. Setup: `npm i -D playwright && npx playwright install chromium`, once per project. Catches the failure mode where a scroll-driven build ships without anyone having seen its intermediate states.

### Anti-slop checks

- **[impeccable.style](https://impeccable.style/#slop)** — 62 checks for AI design defaults, plus `PRODUCT.md` / `DESIGN.md` conventions for persisting a design system.
- **[Nutlope/hallmark](https://github.com/Nutlope/hallmark)** — `sloplint` runs the check in a real browser. ~50 themes with sample pages. Tiered gates: Floor (never ship), Reflex (overrule with a reason), Finish (never blocks).
- **[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)** — art direction + reference images + browser verification, with a finish gate that runs up to three rounds of fixes.
- **[jakubkrehel/skills](https://github.com/jakubkrehel/skills)** → `better-typography`, `better-colors`, `better-layout`, `better-accessibility`, `better-writing`. Each a reviewable checklist for one axis.

### Distilled: the tells these tools flag

Kept here so the check costs nothing and needs no install.

- Eyebrow label above every heading
- Numbered section markers (01 / 02 / 03) where the content isn't actually a sequence
- "AI beige" — warm cream background, high-contrast serif display, terracotta accent
- Near-black background with a single acid-green or vermilion accent
- Italic serif display headings
- Cards nested inside cards
- Stacks of icon tiles
- Side-tab borders
- Generic CTAs; email signup at the bottom of every page
- Scattered animation with no orchestrating idea

> The retained passes in `01-observation-layer/` carry two of these — an eyebrow above the headline
> and numbered section markers used as decoration. Observation Engine clears both: its section
> numbering denotes an actual study index, and detection timing is driven by the scan position
> rather than a timeline.

---

## People to follow

Sources go stale; people keep shipping.

- **[Leon Lin](https://github.com/Leonxlnx)** — Munich. three.js, WebGPU, GLSL, Python. Builds generative rendering, cinematic motion from code (`cinetic`), procedural sound (`earshot`), plus agent tooling (`taste-skill`, `unlazy`). Closest match to this repo's direction of travel.
- **[Active Theory](https://atlab.io)** — studio behind the Xbox Museum. Experiments hub worth its own pass.
- **[Zara Zhang Rui](https://github.com/zarazhangrui)** — the model for what a repo like this looks like from outside: distinct, well-made repos with a clear voice, each a self-contained showcase.
- **[Marina Budarina](https://budarina.design)** — design technique breakdowns.
- **[Tobia Donadon](https://www.tobiadonadon.com)** — Construct Design; "figuring it out in public" as a working method.

---

## Parked

Shared for this project but not in use. Recorded with the reason so they don't get re-litigated.

| Link | Why parked |
|---|---|
| [mindcase.co](https://mindcase.co) | Paid web-data API — 250+ endpoints over 120+ platforms for agent scraping. Real tool, wrong project. |
| [mascofast.com](https://mascofast.com) | AI mascot generator with animation, $9–89/mo. Produces output, teaches nothing. Belongs with a project that needs a mascot. |
| [scrolltide.co](https://www.scrolltide.co) | $299 lifetime. [182 templates](https://www.scrolltide.co/templates) — hero sections, landing pages, 3D sites — each delivered as a *prompt* to paste into an AI builder rather than as source. **8 are free:** Otis, SELENE, NAÏADE, Glacier, Fluxora, Visor, Monsoon, Aurora. Previews are worth browsing for ideas; the prompts run against the method here. The free skill in section 2 carries the readable source, which is the half that teaches anything. |

## Unresolved

Shared but never read. X blocks fetching, so no content was ever captured from these. Recoverable
only by screenshotting the posts.

- `x.com/monokern/status/2071257133614584186`
- `x.com/monokern/status/2071246711222055363` — article-style post on building a portfolio site with an AI coding agent; the headline surfaced via search, the thread never did
- `x.com/amirmushich/status/2077062962657870049`
- `x.com/codemira_/status/2076658810593370520`

---

## Gaps

Named so they're visible rather than discovered mid-build.

- **Shader and motion fundamentals.** Still no source here that teaches GLSL, WebGL or easing from the ground up. ThreeUI Community narrows the gap — it's readable, MIT-licensed, procedurally generated Three.js and shader source — but reading finished components is not the same as learning the underlying library. The heat-shimmer, oil-slick hover and particle work in the best references all sit behind this.
- **Typography as craft.** `better-typography` is a checklist, not an education. `sumukh.art` covers text *effects*, which is a different thing from typesetting.
- **Original imagery.** Partly addressed by `vane-gpt-image-skills`, but generation happens outside this repo's workflow.
- **Original 3D geometry — now closed.** CadQuery authors parametric geometry from Python with no GPU and no generator, and assimp converts it to something the web can load. The exosuit failed for want of exactly this.
