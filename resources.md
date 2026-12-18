# Brain Box

A working index of tools, references and techniques for building things — across hardware,
software, web and 3D.

Not a reading list and not a toolchain. Nothing here is installed by default; a thing gets reached
for when a build needs it. Each entry says what it's good for, what it costs, and where it bites.

## How this is organised

**Domain first, then the stage within that domain.** A reference is only useful if you can find
the right thing at the moment you need it, so entries are filed by *when you'd reach for them*
rather than by what they are.

Everything ever filed here is recorded somewhere, including what didn't earn a place — see
**Parked**, with the reason, so nothing gets re-litigated.

## For agents

Point an agent at this file with its raw URL:

```
https://raw.githubusercontent.com/IamTemmy/design-lab/main/resources.md
```

Or in plain words to any agent that can fetch: *"Read
https://raw.githubusercontent.com/IamTemmy/design-lab/main/resources.md and work from it."*

It is deliberately **one file, ~35 KB**, so it fits in a single fetch with no crawling. Split by
domain only when a domain outgrows the page.

**What an agent should take from it.** Pick from what is already here before inventing an
approach. Honour the licence notes and the stated restrictions — several entries are free to read
and not free to ship, and at least one author has asked not to be rebuilt. Where an entry names a
catch (a GPU requirement, a non-commercial dependency, unstated terms), treat the catch as part of
the entry, not a footnote. The **gaps** section at the bottom says what this file does *not* cover;
when the task lands there, say so rather than reaching for the nearest adjacent thing.

## How to use it

- **Starting a project:** skim the domain that fits, then the stage you're at.
- **Adding to it:** an entry earns its place by being usable, not by being impressive. Record the
  licence, the hardware requirement and the catch, because those are what decide whether it's
  reachable on the day.

---

# Web & interface

## Finding the concept

Where to go when there's no question yet, or the question needs sharpening.

### Galleries

| Source | What it's good for |
|---|---|
| [mesh3d.gallery](https://mesh3d.gallery) | The sharpest filter for web 3D. ~382 hand-reviewed Three.js / WebGL sites, tagged by stack (R3F, GSAP, Babylon) and technique. Separate **Experiments** section for shader studies and particle systems. Blog carries technique breakdowns and creator interviews. |
| [cta.gallery](https://cta.gallery) | Single-element gallery: calls to action only. Free, by Salim Lunat. Narrow by design and useful for it — the CTA is the element most often left as a default button, and a gallery of nothing else forces you to look at it as a design problem. |
| [inspora.design](https://inspora.design) | Curated visual design feed — dashboards, components, widgets, illustration. Filters for Web, Branding, Product, Motion, 3D, Print. Broader and flatter than mesh3d. |
| [recent.design](https://recent.design) | Similar feed, plus dedicated galleries for launch videos, OG images, app icons, app store screenshots. Also runs a design job board. |
| Awwwards [3D](https://www.awwwards.com/websites/3d/) · [WebGL](https://www.awwwards.com/websites/webgl/) · [Experimental](https://www.awwwards.com/websites/experimental/) | Go straight to these category pages, not the homepage. The general feed is mostly agency marketing sites. |
| [60fps.design](https://60fps.design/) | **The motion reference, and unlike anything else here.** ~2,150 real interactions from ~499 shipped iOS apps — Airbnb, Revolut, Duolingo, the App Store — recorded and broken down frame by frame. Filter by gesture (drag, swipe, pinch), by pattern (onboarding, loading, splash) or by effect (bounce, spin, spring physics). Not components to copy: evidence of how good motion actually behaves. Also ships an MCP offering as design reference for agents. |

### Build queue — sites with a mechanic worth owning

Each has a signature interaction that could carry a study.

- **[bruno-simon.com](https://bruno-simon.com)** — drivable 3D world as a portfolio. Physics, achievements, a leaderboard circuit, visitor-left messages. Source is public: [folio-2025](https://github.com/brunosimon/folio-2025), Blender files included. The reference point everything else in this genre gets measured against.
- **[play.mint.gg/complete-shelf](https://play.mint.gg/complete-shelf)** — Three.js editorial bookshelf, drag to browse, pull a volume forward to inspect. Source: [mintdotgg/bookshelf](https://github.com/mintdotgg/bookshelf) — `ShelfEngine.ts`, `cover-art.ts` (procedural covers), `book-motion.ts` (collision-safe camera framing).
- **[silencio.es](https://silencio.es)** — agency services reframed as supermarket products. Barcode scan → running receipt → checkout.
- **[hermeus.com](https://hermeus.com)** — engine heat-shimmer distorting the headline behind it. Thematic detail used as the UI effect rather than a generic blur. Shader work; see the shader gap below.
- **[lucasmartinic.com](https://lucasmartinic.com)** — pixel-art studio room that is *actually* real-time 3D with a low-fi render style on top. Proof that a deliberate constraint beats chasing fidelity.
- **[xbox.activetheory.dev/en/map](https://xbox.activetheory.dev/en/map)** — 20 years of console history as an explorable drifting map. By [Active Theory](https://atlab.io).
- **[juan.arregu.in](https://juan.arregu.in)** — the mechanic is an embedded terminal: a real prompt with tab-complete and runnable commands, used as navigation. One of them, `/Agents`, serves an `agent.md`, so the site addresses machine readers as well as human ones. Painted fresco portrait on dark brown, which makes the terminal land harder by contrast.
- **[adenekan.me](https://adenekan.me)** — **the component-level entry; everything else in this queue is a page mechanic.** Adenekan Wonderful, a product engineer in London working across design, product and engineering, who also DJs as A45. The site's spine is a wall of UI component previews, each shown in light and dark: `rocker-switch`, `detent-dial`, `dynamic-island`, `glass-ring`, `dot-morph`, `warp-slider`. **Build the detent dial first** — a dial that clicks into positions is a complete study on its own: angular input, discrete stops, resistance between them, and the feedback that sells the click. Small enough to finish, hard enough to teach something. Live local clock and a music-player footer ("Up next · 0 queued") as ambient page furniture. React and TypeScript, almost certainly Next.js. Work shown includes Audiomack 4.0 (~7M monthly visitors), a stem-splitting editor, and Scoutbar (open source). No licence and **no stated restriction on reproduction or AI assistants** — checked, clears the standing rule below.

  Its "Vault" advertises 200+ components and **45+ sounds**. The sounds are the interesting part and the reason for the new gap at the bottom. *The Vault page itself couldn't be fetched or found by search — terms, price and whether source is included are all unverified.*
- **[jyothishvm.com](https://www.jyothishvm.com)** — heavily JS-rendered and never actually read. **Needs a screenshot or an `explain-interface` pass before it can be used.**
- **[jacksonmayne.com](https://jacksonmayne.com)** — product designer and developer. Only metadata came back on fetch. **Unread — same state as jyothishvm.**

### Archived studies

- **[Follow a Thread](./prototypes/follow-a-thread/index.html)** — Snaggboard corkboard study. Pick a spool to draw a cord from an event flyer to related campus papers. Open the HTML locally to try the three sample threads.

### Craft reference — study, don't rebuild

Well-made sites where the lesson is restraint, hierarchy and finish rather than a mechanic.

- **[jackentee.com](https://jackentee.com)** — art director, video-driven case studies for real agency clients. Pure visual craft, no interactive gimmick.
- **[simondoba.com](https://simondoba.com/en)** — clean freelancer site, Next.js + GSAP + Motion. A baseline for what "competent professional" looks like.
- **[aniketpawar.com](https://www.aniketpawar.com)** — developer portfolio with craft and animation demos.
- **[swamii.me](https://swamii.me)** — motion and SVG animation touches; transparent about its own influences.
- **[ripgrim.com](https://www.ripgrim.com)** — deliberately minimal, almost anti-portfolio. The study in restraint.
- **[tirumalach.com](https://tirumalach.com)** — conventional structure done cleanly: anchored nav, count-up stat panel, a "Puffy UI" mascot linking to a side project. A baseline, not a source of mechanics.
- **[midejohnson.xyz](https://www.midejohnson.xyz/)** — brand and visual designer in Lagos: identities, packaging, social visuals, motion graphics. **The only entry here for a non-interface discipline**, which is why it earns a place — everything else in the brain box is interaction and interface, nothing covers identity, packaging or typography-as-branding. Be clear about where the value sits: the site itself is plain static HTML with WebP images and no framework, and the actual work lives on Behance behind project links. Study the work, not the build. One interaction choice is worth stealing: the motion section says *tap any film to watch it with sound* — films play on tap rather than autoplaying. Same family of restraint as the WCAG pause pattern below. No stated reproduction restriction; a "© Design by Mide" credit in the header.

### Reference only — author has asked not to be rebuilt

- **[nexvyn.dev](https://nexvyn.dev)** — worth seeing: a pixel sheep sprite hiding an `/island` game page, and a project called *kudos* that turns GitHub stars and X followers into a celebration video. **The page carries a meta tag asking AI assistants not to reproduce or rebuild the site** (`<meta name="ai-notice">`). Look at it, learn from it, don't clone it. Two interface ideas on its homepage, general enough to redraw in your own language: a pen stroke that draws itself under a word on hover ("Design Engineer"), and a small card that peeks out of an inline link on hover ("book a call" opens a mini calendar). Snaggboard drew its own corkboard versions (a red pen circling a date; a group's index card peeking from behind its name) without taking anything of the site's.

> Standing rule: before a site enters the build queue, check for a stated restriction — a meta tag,
> a licence, a line in the footer. Anyone studying other people's work should be first to honour
> the ones who decline.

## Understanding how it was built

The step that builds skill, and the one easiest to skip.

- **[jakubkrehel/skills](https://github.com/jakubkrehel/skills) → `explain-interface`** — give it a live URL or a screenshot, get back how the site, effect or animation was made. Highest-leverage item here for learning. Point it at anything above.
- Same repo → **`teardown`** (technical illustration as configurable SVG) and **`variant`** (build several versions of a component to compare side by side).
- **[chanhdai.com](https://chanhdai.com)** — the most directly useful thing here for this step. A polished design-engineer portfolio whose **entire source is MIT on GitHub** at [ncdai/chanhdai.com](https://github.com/ncdai/chanhdai.com) (~2.4k stars). Next.js 16, React 19, Tailwind 4, Base UI, shadcn; ~80 registry items, 51 components, 14 blocks. Read it for the ⌘K palette, the cursor-following element, the optional click sound, the wheel picker, and a 404 page with a playable brick-breaker. A finished portfolio you can read end to end is rarer than a finished demo.
- **[scrolltide/ai-studio-skill](https://github.com/scrolltide/ai-studio-skill)** — nine complete shipped scroll-driven builds as readable source (481-frame scroll film storefront, parallax expedition site, WebGL face, WebGL contact footer), plus a house style guide distilled from 317 builds and scroll patterns in vanilla code. Instructions, patterns and scripts are MIT; the library builds stay © Scrolltide — readable, not republishable.
- **[mesh3d blog](https://mesh3d.gallery/blog)** — written breakdowns and interviews, when a human explanation beats a machine one.
- **Open source to read rather than run:** `mintdotgg/bookshelf`, `brunosimon/folio-2025`, `ncdai/chanhdai.com`. Complete, shipped work with the source open. Rare.

## Choosing the direction

Palette, type, layout — before writing code.

- **[ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** — raid the data, skip the generator. 194 colour palettes, 74 font pairings, 80 catalogued UI styles, 141 UX guidelines. A lookup table when a direction needs grounding.
- **[Construct Design](https://www.tobiadonadon.com/projects/construct/design)** — 417 hand-made designs (256 React components, 102 heroes, 59 app screens). Browsing is free; code is €15/mo. Treat the free browse as a reference library.
- **[budarina.design/prompts](https://budarina.design/prompts)** — curated prompt library for generating visual assets.
- **[Motionsites-AI/claude-skill](https://github.com/Motionsites-AI/claude-skill)** — a free Claude Code plugin marketplace from MotionSites, ~2k stars, carrying one plugin: `motionsites-web-builder`, aimed at cinematic landing pages and hero sections "instead of average AI layouts." Install with `/plugin marketplace add Motionsites-AI/claude-skill` inside Claude Code, then `/plugin`. Same family as the anti-slop tools further down, but it builds rather than checks.
- **[VaneAi888/vane-gpt-image-skills](https://github.com/VaneAi888/vane-gpt-image-skills)** — structured image-generation recipes: cinematic poster design (36 layouts), photo-to-sticker-pack, book-to-poster. Runs wherever image generation is available. For when a build needs original imagery rather than borrowed references.

## Technique sources

Raid these for a specific effect mid-build.

- **Svelte component sets by Sikandar Bhide** — port the technique, not the framework:
  [sv-animations](https://sv-animations.vercel.app/magic) (aurora text, border beam, meteors, morphing text, dither shader, progressive blur) ·
  [sv-matrix](https://sv-matrix.vercel.app) (50+ dot-matrix loaders) ·
  [sv-efferd](https://sv-efferd.pages.dev) (60+ marketing blocks)
- **[rareui.com](https://rareui.com)** — free and open source. 31+ animated React components on Tailwind + Motion, one file each, installable individually via the shadcn CLI. The React/Motion counterpart to the Svelte sets above.

### Animation engines and renderers — what each is actually for

Fourteen repos arrived as one list. Undifferentiated, that's noise; they do genuinely different jobs, so here they are by job. **All MIT unless noted.**

**Tweening and easing — the layer the motion gap is about**

- **[franciscop/ola](https://github.com/franciscop/ola)** — **start here, and not because it's the biggest.** It solves the one problem the rest don't: interruption. Its own framing is that other libraries "don't move smoothly when there's an update while the previous transition is still ongoing," and Ola makes sure there are no harsh corners. That is *the* failure in interactive UI — a hover re-triggered mid-transition, a value updated while it's still travelling — and everything else here handles it badly or not at all. Driven by equations rather than frame stepping, so it computes a value only when read. ~1.8k stars, MIT, tiny. Last pushed 2021: finished, not abandoned, for a library this small.
- **[jeremyckahn/shifty](https://github.com/jeremyckahn/shifty)** — a TypeScript tweening engine built to be wrapped by higher-level tools rather than used directly. ~1.5k stars, 14 years old, MIT. The reason it's here: it takes **custom easing formulas**, so it's a place to write an easing curve by hand and watch what it does. Powers GDevelop and ProgressBar.js.
- **[juliangarnier/anime](https://github.com/juliangarnier/anime)** — the general-purpose one, ~62.6k stars, MIT, actively developed. V4 is modular ES modules, and ships easings, cubic-bezier, spring, scroll, draggable and splitText as separate imports. Note the history: **V4 was sponsor-only early access for a period** before going public — it's MIT on npm now, but that's the shape of the funding model.
- **[CreateJS/TweenJS](https://github.com/CreateJS/TweenJS)** — part of the older CreateJS suite (EaselJS for graphics, TweenJS for motion, PreloadJS for assets, **SoundJS for audio**). Honest read: this is for codebases already on CreateJS that want low-level control and are comfortable with older API patterns. **But SoundJS is worth a look against the interface-sound gap below** — it's the one audio library that arrived in this batch, even sideways.

Between ola, shifty and anime v4 there is now enough material to *study* easing and spring behaviour by writing curves and watching them. Still not a teacher — the gap below stands, narrowed.

**2D canvas renderers**

- **[konvajs/konva](https://github.com/konvajs/konva)** — ~13.6k stars. Its differentiator, per its own author (who says plainly he's biased): **official bindings for React, Vue, Svelte and Angular — no other canvas library has all four** — plus multi-layer rendering where each layer is its own canvas. Built for interactive applications: design editors, annotation tools, diagrams, dashboards.
- **[jonobr1/two.js](https://github.com/jonobr1/two.js)** — ~8.5k stars. Its differentiator is being **render-agnostic**: the same API draws to canvas, SVG *or* WebGL. Useful when the output target isn't settled, or when the same scene needs to be both an interactive canvas and an exportable SVG.

**3D as HTML**

- **[lume/lume](https://github.com/lume/lume)** — 3D scenes written as custom HTML elements (`<lume-box>`, `<lume-gltf-model>`), three.js rendering underneath, Solid.js for reactivity, mixing real `<button>` elements into a lit 3D scene so they take lighting and cast shadows. Genuinely novel idea. **The caveat is blunt: started 2014 and still working towards 1.0**, and its own docs note animations run through Tween.js because Lume doesn't have its own. Interesting, not dependable.

**Programmatic video**

- **[motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas)** — ~15.2k stars. Two things: a TypeScript library using **generators** to program animation, plus an editor with real-time preview. Often described as "manim but TypeScript." **Check its health before committing** — last push was February 2025, and the community has openly asked whether it's abandoned, noting its domain stopped resolving. **[redotvideo/revideo](https://github.com/redotvideo/revideo)** is an active fork extending it with audio editing.
- **[ManimCommunity/manim](https://github.com/ManimCommunity/manim)** — Python, ~27k stars, the community fork of 3Blue1Brown's engine, recommended over the original for active maintenance and documentation. **Double-licensed MIT** — one copyright 3blue1brown LLC, one the Manim Community. **The install trap is explicit and worth repeating: the two manims are not interchangeable.** Its own README warns that using these instructions for `3b1b/manim`, or that repo's for this one, will cause problems. Needs LaTeX, ffmpeg and cairo.
- **[remotion-dev/skills](https://github.com/remotion-dev/skills)** — agent skills for Remotion: captioning, scaffolding with `create-video`, Studio interactivity, map animation with Mapbox/MapLibre/MapTiler/CesiumJS. **Remotion's licence is the thing to watch and it's mixed inside one project** — its own docs state bolded APIs are under the Remotion licence requiring a company purchase, unbolded ones MIT. Remotion's own comparison page concedes the distinction: it is source-available requiring a company licence, "while Motion Canvas is truly open source software."
- **[motiondivision/motion](https://github.com/motiondivision/motion)** — the library formerly known as Framer Motion, now its own org, covering JavaScript, React and Vue, with a paid Motion+ tier.

**Export**

- **[mattdesl/gifenc](https://github.com/mattdesl/gifenc)** — fast pure-JS GIF encoder, browser and Node, MIT. Lower level than GIF.js but **often more than twice as fast** at similar visual quality. The practical use here: turning a canvas study into a GIF for a writeup without a video pipeline.

**Not verified**

- `airbnb/lottie-web` — the runtime for After Effects animation exported as JSON. Well known, but its licence and current state weren't independently checked in this pass; verify before depending on it.
- `flohoeller/aff…` — item 1 in the thread, truncated. **No GitHub account by that name could be found**; the spelling is probably wrong. Send the full URL if it matters.

### React component libraries — pick one or two, don't collect them

**[shadcn/ui](https://ui.shadcn.com)** is the substrate under almost all of them — not a library
you install but a CLI that copies component source into your repo, so you own and edit it. Every
entry below installs through `npx shadcn add`. Learn this one; the rest are registries that ride on it.

The ten below overlap heavily. All are React + Tailwind. Most now ship an MCP server or an agent
skill — the category has largely reorganised itself around agent consumption, though Prestige UI
is a working counterexample. Nearly all are freemium: a free or MIT core with a paid tier, usually
$200–250, occasionally much less.

**Collecting ten of these is noise.** Only three genuinely differ in kind: **React Bits** for
breadth and its standalone tools, **bencho.dev** for organising by gesture instead of by
component, and **Cult UI** for its AI-agent interface patterns. The rest are variations on
animated React components; knowing one well beats browsing all of them.

| Library | Focus | Free tier | Paid |
|---|---|---|---|
| [reactbits.dev](https://reactbits.dev) | **The biggest, and the one with tools attached.** 165+ animated components for text, backgrounds and UI, each in four variants (JS/TS × CSS/Tailwind), ~18.7k stars. Ships three standalone tools: **Background Studio** (customise animated backgrounds, export as video, image or code), **Shape Magic** (inner rounded corners between shapes, export SVG or clip-path) and **Texture Lab** (20+ effects — noise, dithering, ASCII — on images and video). Vue port at vue-bits.dev. | All of it | — |
| [motion-primitives.com](https://motion-primitives.com) | By Julien Thibeaut (ibelick). ~34–67 animated React components on motion.dev + Tailwind — text effects, transitions, micro-interactions. Deliberately small primitives that compose into existing interfaces without importing layout opinions. Own CLI *or* shadcn. | MIT | Motion-Primitives Pro exists |
| [cult-ui.com](https://www.cult-ui.com) | **The one with AI-agent patterns.** ~157 items, thousands of stars. Beyond animated components it ships 92+ AI agent patterns — multi-step tool use, routing to specialised agents, task assignment with deliverable tracking — built on the AI SDK. Explicitly "an extension of the shadcn/ui ecosystem for motion-rich, niche components," not an npm library. | MIT | pro.cult-ui.com for blocks and templates |
| [animate-ui.com](https://animate-ui.com) | Animated versions of Radix/shadcn primitives plus text effects and background transitions. React, TypeScript, Tailwind, Motion. ~2k stars. **Its own README says it is in Beta — components may carry bugs and change regularly.** | MIT | — |
| [beui.dev](https://beui.dev/) | Broadest, and the best free default. 237 React + 89 React Native components, charts, micro-interactions, sounds. Framer Motion + Tailwind; RN side uses Reanimated and Gesture Handler. | MIT, substantial | Pro ~$199–249 lifetime |
| [bencho.dev](https://bencho.dev/) | 100+ interaction blocks — Radar, Dice, Genie effect, Flap board, Swipe deck — **tagged by gesture** (drag, hover, press, swipe, slide) rather than by component type. That taxonomy is the real value: it's a way of thinking about interaction, not just a catalogue. | Unclear from the site | Has pricing + sponsor pages |
| [affectui.com](https://www.affectui.com/) | AI-product and SaaS specific: Agent Tree, Approval Card, Agent Graph, Agent Inbox, KPI Board. 291 items. One `.tsx` per component with styles inline — no Tailwind or animation dependency. | 75 items, MIT | Pro from $249 one-time |
| [boardui.com](https://www.boardui.com/) | Dashboards and agentic interfaces. 105 components including 19 chart types, 400+ design tokens, 18 Pro templates. React 19.2, Tailwind v4, React Aria, TanStack Table. | MIT core, public repo | €149 / €199 lifetime / €349 for 5 devs |
| [originkit.dev](https://www.originkit.dev/) | Animated web components, also usable in Framer. | Free — **licence not stated on the site** | — |
| [prestigeui.com](https://prestigeui.com/) | **Block-heavy, and the cheapest here.** 86 components but 157 full-page blocks — built for shipping landing pages, not composing app UI. React 19, Tailwind v4, Motion, TypeScript, lucide-react; sits alongside shadcn/ui and borrows its design tokens. No runtime package. **No MCP server or agent skill** — the exception to the pattern above. | 48 components, no account | $79 one-time (listed down from $99); Pro blocks as source, templates, lifetime updates, commercial and client use. No refunds. **Licence only at /terms, not summarised** |
| [21st.dev](https://21st.dev/) | Marketplace scale rather than a curated set: ~12,000 components, 510 templates, 1,064 themes, **426 shaders**, 29,000 icons. Copy-prompt button per component for pasting into an agent. | Browse everything; 2 copies/day | From $6/mo billed yearly |

> **Licence caveats — the common failure of this category.**
>
> **React Bits is MIT *plus the Commons Clause*.** That is not plain MIT: Commons Clause removes
> the right to sell the software itself. Fine for a site you build; a problem if the components
> end up inside something you charge for. The only entry here with that restriction, and the
> easiest to miss because the badge says MIT.
>
> **21st.dev doesn't state a library-wide licence** — it says code lands in your repo "as source
> you own," which is not the same thing. Its 426 shaders are tempting against the shader gap, but
> unverified terms make that a poor place to source from. **originkit** is free and silent on
> terms. **Prestige UI** points at a terms page without summarising it.
>
> Four of ten don't tell you plainly what you may do with the code. Check before building on any
> of them.

**If you want more of these rather than fewer:** [libraries.dev](https://libraries.dev) indexes UI
effect libraries and ML models for React and agent-driven interfaces, with playgrounds to preview
and tune an effect before taking it. A directory rather than a library — useful for finding the
eleventh, though the argument above is that you don't need it. *Description is secondhand; the
site itself hasn't been read directly from here.*

- **[horizonx.so](https://horizonx.so/)** — not a component library: an **asset** subscription. UI kits and templates, but also textures, shaders, cursors, device mockups, 3D environments, game assets, icons, sounds and 3D models. MCP server, Figma plugin, desktop app. $24.99 / $39.99 / $99.99 a month with download caps, commercial licence included; open-source packs keep their original licence. The only subscription in the brain box — judge it against what a month actually produces.
- **[Paper Shaders](https://shaders.paper.design)** ([paper-design/shaders](https://github.com/paper-design/shaders)) — **the clean answer to the shader gap.** 30 zero-dependency canvas shaders — mesh gradient, Perlin noise, Voronoi, dithering, metaballs, warp, water, dot orbit, fluted glass — each as a React component from `@paper-design/shaders-react` *or* as a raw fragment-shader string from `@paper-design/shaders` for vanilla use via `ShaderMount`. ~488 stars. The raw-GLSL export is the part that matters: readable fragment shaders you can take apart, not a black-box component.

  **Read the licence history before using it.** Sources disagree, so here is what's actually true: it shipped under **PolyForm Shield** (which bars use in anything competing with Paper), and the changelog records the licence changing to **Apache 2.0** at v0.0.77. Third parties downstream confirm Apache 2.0. But **the official docs site still states PolyForm Shield** and names the non-compete — stale text that will mislead anyone who reads docs rather than the repo. Trust the repo's LICENSE file, and re-check it before shipping; the README's Apache statement carries its own caveat about redistributing the code as part of another shader library. Also: pin the version. They ship breaking changes under `0.0.x`.

  This is also what makes 21st.dev's shaders traceable — its shader builder generates from Paper Shaders under Apache 2.0, so those specific ones have a licence even though 21st.dev states none library-wide.
- **[threeui.com](https://threeui.com)** — Meng To's Three.js / WebGL library, and the best shader material here. Forked to [IamTemmy/threeui](https://github.com/IamTemmy/threeui); upstream is [MengTo/threeui](https://github.com/MengTo/threeui). MIT, 142 MB checked out (mostly assets).

  **Where the useful part lives.** `src/components/` is the catalog site's own UI — ignore it. The library is `src/shaders/`: 47 effect directories, each typically a renderer, a shader file, and a thin React wrapper. The GLSL is hand-written and commented with intent, not minified or generated — `crt/crtShaders.ts` is 115 readable lines annotating what each analogue artefact imitates. Shader source written by someone who could explain it.

  **Effects worth knowing about:** `crt` · `liquid-metal-button` · `warp-field` · `constellation-field` · `dot-matrix` · `semantic-bloom` · `data-pixel-arc` · `predictive-arc` · `energy-orb` · `laser` · `uplink-loader`.

  **Caveats.**
  - **Pro is not in the repo** — $299 lifetime or $199/year via an authenticated CLI. Pro and Beta modules are filtered out before the public source is generated. The fork holds the Community half, which is the half the licence covers.
  - **A fork preserves source, not previews.** Catalog thumbnails load from threeui.com and are explicitly not redistributed.
  - **`src/shaders/bookshelf/` is generated from the complete-shelf project** — the same build listed above via [mintdotgg/bookshelf](https://github.com/mintdotgg/bookshelf). It's a 4,241-line artefact marked do-not-edit, and ThreeUI's third-party notices don't mention it. Read the original repo instead: cleaner source, unambiguous licence.
  - **Using it teaches nothing; reading it might.** Their own docs say the components expose variants and controls, and going past those means editing the source.
  - Several unrelated projects are called `three-ui`. The one meant here is `MengTo/threeui`.

  **Catalog pieces worth an idea, not code.** [Filmstrip carousel](https://threeui.com/ui-elements/character-carousel/character-filmstrip) (cards on a rail that leans back on both sides, the middle one near) became Snaggboard's officers and homepage marketplace strip, redrawn from scratch; [Sketchbook](https://threeui.com/css/sketchbook) (paper pages that turn and curl) and [Engraved Certificate](https://threeui.com/ui-elements/engraved-certificate) (guilloche lines) are kept as ideas. Most of the rest is glow-on-black 3D: wrong for a paper look, and heavy on a phone.
- **[glassen](https://glassen.mintlify.site/)** — elastic glass as an npm library: pull, stretch and reshape refractive lenses over live content. Rust drives the geometry and spring motion, WebGL 2 does the refraction. SVG paths and masks as lens shapes; images, DOM or GPU textures as sources; nested scenes with rigid-body physics. Ships a `SKILL.md` agent guide. The nearest packaged thing to the hermeus heat-shimmer problem.
- **[sumukh.art](https://www.sumukh.art)** — portfolio whose "Moods" section is really 14 text-effect studies: Text Tear, Liquid Morph, Paint Drip, Metallic Glow and more. Next.js, React, Three.js, Motion. Go for the text effects — a category nothing else here covers.
- **[scroll-world](https://github.com/oso95/scroll-world)** — scroll-driven camera flight through 3D scenes. Generates video assets via paid APIs, roughly $27 for a 6-scene page. Read the `scrub-engine.js` approach; don't necessarily run it.
- **[archify](https://github.com/tt-a1i/archify)** · **[diagram-design](https://github.com/cathrynlavery/diagram-design)** — self-contained interactive HTML/SVG diagrams, for explaining a system rather than decorating one. diagram-design's own rules are worth stealing outright: one accent colour, 1px hairlines, no shadows, coordinates on a 4px grid.
- **[ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template)** — rebuilds a site from its URL as a Next.js app. Legitimate use is the one its README names: learning how a production site achieves a layout or animation. Not for passing work off as your own.
- **[zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides)** · **[beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates)** — when work needs to be *presented* rather than browsed.
- **[stitch-skills](https://github.com/google-labs-code/stitch-skills)** — Google Stitch's skill library (code-to-design, design systems, Remotion walkthrough videos). Requires their MCP server; heavier setup than the rest.

## Checking the work

The step that catches "why does this look cheap" before it ships.

### Verification tooling

- **`scripts/scrollshot.mjs`** from [scrolltide/ai-studio-skill](https://github.com/scrolltide/ai-studio-skill) — Node + Playwright, captures the page at 0 / 25 / 50 / 75 / 100% scroll on desktop and phone, and flags a pinned stage that has stopped moving. Setup: `npm i -D playwright && npx playwright install chromium`, once per project. Catches the failure mode where a scroll-driven build ships without anyone having seen its intermediate states.
- **Motion Agent** from [transitions.dev](https://transitions.dev/) — `npx transitions-agent` scans a codebase, scores its motion 0–100, and suggests fixes. It can open pull requests, and a GitHub Action can gate merges on the score. A linter for animation quality is a genuinely unusual thing to have; this is the only one here. The same site carries 48+ CSS and React transitions (card resize, modal open/close, toggles, tooltips, accordions, shimmer text), a prompt-to-component builder, an MCP server, and a **Motion Skill** — a downloadable `.md` that teaches a coding agent the transition set. Free tier plus a Pro tier; repo is `Jakubantalik/transitions.dev`, licence not stated on the site.

### Accessibility patterns worth copying

- **[apple.com](https://www.apple.com)** — the homepage's auto-rotating entertainment gallery carries a 24px grey play/pause circle beside its dots. WCAG 2.2.2 (Pause, Stop, Hide) requires a pause on anything that moves on its own for more than 5 seconds; this is the quiet way to meet it. Stopping only on hover or focus doesn't count.

### Anti-slop checks

- **[impeccable.style](https://impeccable.style/#slop)** — 62 checks for AI design defaults, plus `PRODUCT.md` / `DESIGN.md` conventions for persisting a design system.
- **[Nutlope/hallmark](https://github.com/Nutlope/hallmark)** — `sloplint` runs the check in a real browser. ~50 themes with sample pages. Tiered gates: Floor (never ship), Reflex (overrule with a reason), Finish (never blocks).
- **[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)** — art direction, reference images and browser verification, with a finish gate that runs up to three rounds of fixes.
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

> Worked example: the retained passes in `01-observation-layer/` carry two of these — an eyebrow
> above the headline and numbered section markers used as decoration. Observation Engine clears
> both: its numbering denotes an actual study index, and detection timing is driven by the scan
> position rather than a timeline.

---

# 3D, geometry & assets

For when a build needs geometry, a rig or a video that doesn't exist yet.

## Geometry from code — no GPU, no licence, no generator

- **[CadQuery](https://github.com/CadQuery/cadquery)** — parametric 3D CAD as short Python scripts on the OpenCASCADE kernel, **running headless with no GUI**. Describe a part roughly as you'd describe it aloud — `box`, `fillet`, edge selectors like `edges("|Z")` — and it stays parametric, so dimensions become inputs. Exports STEP, DXF, STL, VRML, AMF, 3MF. Apache-2.0, 6.2k stars. Runs in a cloud sandbox: original geometry, authored rather than borrowed. Doubles as a mechanical-design tool, not just an asset pipeline.
- **[OpenSCAD](https://github.com/openscad/openscad)** — the same idea with its own language, working like a 3D compiler: write a script, it renders the model. Constructive solid geometry plus extrusion of 2D outlines. Reads DXF, reads and writes STL and OFF. Aimed at mechanical parts, explicitly not artistic modelling. 10.2k stars.

## Driving Blender

Both need Blender installed locally — reachable from a session linked to the Mac, not from a cloud sandbox alone.

- **[rust-blender-mcp](https://github.com/EL4CTEO/rust-blender-mcp)** — an MCP server in Rust exposing 26 typed tools for modelling, materials, UVs, baking, animation, rendering and export, so an agent rarely has to write Python. Each change is transactional: one undo step, a scene diff in the reply, rollback on failure. Guarded Python `exec` that can be switched off, plus a `doctor` command. Blender 4.2+, Apache-2.0. Only 9 stars — very new, treat as unproven.
- **[claude-blender-skills](https://github.com/mromidev/claude-blender-skills)** — three complete film workflows (night FPV drone shot with physics and generated sound, an ultra-realistic forest drive, a 20-second snowy night story film), each the actual scripts behind the author's videos. MIT, 206 stars. Needs Blender 4.4+, a GPU for Cycles (theirs was an RTX 5070), Python 3, ffmpeg, numpy and scipy. Assets are your own or CC0 from Poly Haven.

## Rigging and motion capture

- **[UniRig](https://github.com/VAST-AI-Research/UniRig)** — SIGGRAPH 2025 automatic rigging: hand it a mesh, get back a predicted skeleton and per-vertex skinning weights from an autoregressive transformer, for humans, animals or objects. In: `.obj` `.fbx` `.glb` `.vrm`. Out: `.fbx`, mergeable into a rigged `.glb`. MIT, 2.5k stars. **Needs a CUDA GPU with 8GB+ VRAM — not runnable on a Mac.**
- **[Motion2MixamoRig](https://github.com/MaxLiu22/Motion2MixamoRig)** — transfers movement from a video, or a pose from a photo, onto a Mixamo-rigged character. Outputs a skinned `.glb` plus motion data and a self-intersection report. Apache-2.0 code, 2.2k stars. **Licence trap: it needs SMPL-X, which is MPI-gated, non-commercial by default, and must not be redistributed.** Slow on CPU — 8–15 minutes for a 30-second clip, roughly double with hand detection.

## Processing, conversion, inspection

Double-duty: these serve sensor and point-cloud work as much as asset pipelines.

- **[assimp](https://github.com/assimp/assimp)** — the universal adapter. Imports 40+ 3D formats into one in-memory structure (FBX, COLLADA, glTF, STL, 3MF, IFC and more), exports a smaller set, and post-processes meshes: normals, tangents, triangulation, duplicate-vertex removal. Modified 3-clause BSD, so it links statically. Bindings across C#, Python, JS/Node, Rust and others. 13.2k stars. The piece that gets CadQuery output into something Three.js can load.
- **[Open3D](https://github.com/isl-org/Open3D)** — 3D data structures and algorithms, scene reconstruction, surface alignment, PBR rendering, GPU acceleration, and ML hooks into PyTorch and TensorFlow. C++ and Python, 14.2k stars. **Relevant well beyond web work** — point clouds, registration and reconstruction are the daily bread of perception and robotics.
- **[PyVista](https://github.com/pyvista/pyvista)** — NumPy-native mesh analysis and plotting: clip, slice, threshold, smooth, then render from a script, a notebook or CI. Ships a CLI for plotting, format conversion and mesh validation. MIT, 3.8k stars. The lighter choice when the job is "look at this mesh and check it" — including scan or sensor output, not just art assets.
- **[glTFast](https://github.com/Unity-Technologies/com.unity.cloud.gltfast)** — Unity's glTF import/export library, Apache-2.0, 127 stars. **Only relevant if a build goes to Unity** — irrelevant on the web, where Three.js loads glTF directly.

## Video and recording

- **[prompt-motion.com](https://prompt-motion.com/)** — the reference layer for the two tools below. ~244 AI motion-graphics videos, each paired with **the prompt or skill that produced it**, filterable by category: kinetic type, charts, particles, code. Entries are marked either *Prompt* (text for one video) or *Skill* (installable instructions for a consistent style across many). Every video was made with Claude Opus; creators rendered with Remotion, HyperFrames or plain HTML. Free, including a "customize a prompt" tool; Pro is a waitlist with no price yet. Submissions come from X and are checked by hand.

  The **charts** and **code** categories are the ones that matter for engineering work — animated data visualisation and animated code walkthroughs are how a sensor result or a build log becomes something watchable.

  **Licence:** videos and prompts belong to their creators, and each entry links back to the creator's original X post; the site states no terms of its own. Read them to learn how a motion prompt is *structured* — that's the transferable part. Lifting one verbatim to produce a lookalike is someone else's work wearing your name.
- **[Remotion](https://github.com/remotion-dev/remotion)** — videos written as React components, rendered via Node, Lambda, Vercel or in-browser. 78.4k stars. **Not plain open source: it carries a special licence and some uses require a company licence.** Read `LICENSE.md` before anything that isn't personal.
- **[VHS](https://github.com/charmbracelet/vhs)** — terminal sessions as GIF, MP4, WebM or PNG frames, scripted in a `.tape` file (`Type`, `Enter`, `Sleep`, `Set`). Needs `ttyd` and `ffmpeg`. MIT, 21k stars. Useful anywhere a README would otherwise carry a wall of pasted terminal output — firmware flashing, build steps, CLI demos.

---

# Software & agent tooling

General-purpose, not tied to one domain.

- **[mindcase.co](https://mindcase.co)** — paid web-data API: 250+ endpoints across 120+ platforms, built so agents can pull public web data without maintaining scrapers. Previously parked as off-topic; it isn't, under a brief this wide. Worth knowing about for anything that needs structured data from sites that don't offer an API.
- **[mascofast.com](https://mascofast.com)** — AI mascot generator with animation, $9–89/mo. Teaches nothing about design, but a project that needs a mascot needs a mascot.
- **[charmbracelet/vhs](https://github.com/charmbracelet/vhs)** — see above. Equally a documentation tool for any CLI work.
- **[jakubkrehel/skills](https://github.com/jakubkrehel/skills)** — the `better-*` family generalises past the web: `better-writing` and `better-accessibility` apply to anything with a reader or a user.

---

# Hardware & embedded

**Nothing filed yet.** The stub is deliberate — padding it would make the index less trustworthy,
not more.

What belongs here when it arrives: PCB and schematic tooling, firmware and RTOS resources, sensor
datasheets and reference designs, test and instrumentation setups, power and battery references,
simulation tools.

Already filed elsewhere but relevant here: **CadQuery** and **OpenSCAD** for mechanical parts and
enclosures; **Open3D** and **PyVista** for point-cloud and sensor-output work; **VHS** for
documenting flashing and build steps.

---

# Cross-cutting

## People to follow

Sources go stale; people keep shipping.

- **[Leon Lin](https://github.com/Leonxlnx)** — Munich. three.js, WebGPU, GLSL, Python. Generative rendering, cinematic motion from code (`cinetic`), procedural sound (`earshot`), plus agent tooling (`taste-skill`, `unlazy`).
- **[Active Theory](https://atlab.io)** — studio behind the Xbox Museum. Experiments hub worth its own pass.
- **[Zara Zhang Rui](https://github.com/zarazhangrui)** — the model for what a public repo looks like from outside: distinct, well-made, each one a self-contained showcase.
- **[Marina Budarina](https://budarina.design)** — design technique breakdowns.
- **[Tobia Donadon](https://www.tobiadonadon.com)** — Construct Design; "figuring it out in public" as a working method.

## Parked

Recorded with the reason so they don't get re-litigated.

| Link | Why parked |
|---|---|
| [mint.studioeightlab.com](https://mint.studioeightlab.com/) | Not a design resource at all — an NFT mint page for 721 onchain "BitSeed" pixel characters on Ethereum, 0.005 ETH each, two per wallet. Filed here only so it doesn't get re-checked. |
| [scrolltide.co](https://www.scrolltide.co) | $299 lifetime. [182 templates](https://www.scrolltide.co/templates) — hero sections, landing pages, 3D sites — each delivered as a *prompt* to paste into an AI builder rather than as source. **8 are free:** Otis, SELENE, NAÏADE, Glacier, Fluxora, Visor, Monsoon, Aurora. Previews are worth browsing for ideas; the prompts teach nothing. The free skill under *Understanding how it was built* carries the readable source, which is the half that does. Two further sections sit behind the same purchase: [/components](https://www.scrolltide.co/components) (animated UI components with prompts and source) and [/shaders](https://www.scrolltide.co/shaders) (270+ animated shader backgrounds). Threads promoting these list them alongside free sites without mentioning the $299 — for shaders, Paper Shaders above is free, Apache-2.0 and ships raw GLSL. |

## Unresolved

Filed but never read, so nothing here is vouched for.

**Couldn't be verified** — searched for and not found. Send a working URL if they matter.

- `recordmee.com` — listed in a thread as "600+ 3D landing page references." Nothing matching surfaced.
- `snapblocks.site` — listed as "UI blocks and scroll animation inspiration." Nothing matching surfaced.
- `skill.lounchpad.com` — listed as "Exclusive Skills: design-focused skills to improve what your AI coding agent builds." Not found; the spelling may be off.

**X posts** — X blocks fetching, so no content was ever captured. Recoverable only by
screenshotting them.

- `x.com/monokern/status/2071257133614584186`
- `x.com/monokern/status/2071246711222055363` — article-style post on building a portfolio site with an AI coding agent; the headline surfaced via search, the thread never did
- `x.com/amirmushich/status/2077062962657870049`
- `x.com/codemira_/status/2076658810593370520`
- `x.com/0xKense1/status/2118717647357395170` — the post that sourced the 3D pipeline set

## Gaps

Named so they're visible rather than discovered mid-build.

- **Shader fundamentals — narrowed twice, still open.** ThreeUI gives hand-commented GLSL that explains its intent; Paper Shaders adds 30 raw fragment shaders under Apache 2.0 that you can take apart and modify. Between them there is now plenty of *readable, legally usable* shader source — which was the missing piece. What's still absent is anything that teaches GLSL from the ground up: coordinate spaces, noise functions, signed distance fields, why a shader is structured the way it is. Reading good shaders is not the same as being able to write one from nothing.
- **Motion fundamentals — narrowed, not closed.** `60fps.design` shows what good motion looks like, frame by frame, from apps that shipped it; `transitions.dev` scores motion in a codebase and ships a skill file teaching the transition set. Between them you can recognise and audit good motion. Neither teaches easing curves, spring physics or timing from first principles. The animation-engine batch narrows it again without closing it: `shifty` accepts hand-written easing formulas and anime v4 exposes easings, cubic-bezier and spring as separate imports, so the curves are now *inspectable and editable* rather than just consumable. Studying them beats reading about them — but no entry here explains why a given curve feels right.
- **Typography as craft.** `better-typography` is a checklist, not an education. `sumukh.art` covers text *effects*, which is a different thing from typesetting.
- **Hardware, entirely.** See the stub above.
- **Brand and identity.** `midejohnson.xyz` is one designer's portfolio, not a resource. Nothing here covers logo systems, packaging, type as a brand voice, or how an identity carries across a site, a deck and a physical object — all of which sit upstream of interface work and decide what it looks like.
- **Interface sound, entirely.** Nothing in the brain box covers audio. Not how a control should sound when it engages, not how to source or make interface sounds, not when sound helps versus when it's an irritation, not the browser constraint that audio can't play before a user gesture. `adenekan.me` is the first entry to touch it at all — 45+ sounds alongside its components, from someone who also DJs and built a stem-splitting editor, so the pairing is deliberate rather than decorative. Sound is the obvious missing dimension in work that is otherwise entirely visual and motion-based: a detent dial that clicks silently is half the interaction. **Worth filling deliberately rather than by accident.** One thread to pull: the CreateJS suite above includes **SoundJS** alongside TweenJS, so a tween engine and an audio library that were designed to run together already exist in one place — dated, but the pairing is the thing.
- **Original imagery.** Partly addressed by `vane-gpt-image-skills`, but generation happens outside this workflow.
- **Original 3D geometry — closed.** CadQuery authors parametric geometry from Python with no GPU and no generator; assimp converts it to something the web can load.
