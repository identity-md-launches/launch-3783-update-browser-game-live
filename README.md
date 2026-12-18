# Tokies game template

A Vite + Three.js starting point for the 3D browser games that launch on Tokies.
A game built on it runs in a sandboxed frame with no network, generates everything
it shows and plays in the browser, and works on keyboard and mouse, touch and controller.

The sample game is Lamplight: a lamplighter crossing a fogbound ruin at night.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

## How it is split

- `src/platform/kit` is the platform kit. It owns the renderer, the frame loop, all
  input, the title, pause, settings, controls and end screens, the audio output and
  saved settings. It is read-only.
- `src/game` is the game: the world, the play, the look and the sound, plus
  `items.json`, the list of its items (empty for a new game). It is the only folder
  a build may change.
- `src/platform/kit/types.ts` is the contract between the two.
- `examples/items/src/game` is not part of any build. It holds the three files of the
  sample game that differ once it has items (`index.ts`, `robot.ts`, `items.json`),
  with every place items touch marked `ITEMS`, for a later items job to read. To run
  it, copy the three over `src/game`.

## Rules for anyone building on this

Read [TEMPLATE_RULES.md](TEMPLATE_RULES.md) first. In short:

- Change only `src/game/**`. Everything else is replaced with the original before
  the game is built and published, so edits elsewhere are thrown away.
- No asset files. Geometry, textures and sound are generated in code.
- No wallet access, no network requests, no links out, no storage, no new
  dependencies, no engine plumbing of its own. Games that try are rejected.
- The game is 3D, has a goal that can be won and lost, lasts 3 to 8 minutes, and
  a player who does nothing loses within two minutes.
- A new game has no items: `src/game/items.json` is an empty list and nothing in
  the game is sold, locked or held back. Items (skins, perks, one paid continue)
  come only from a later items job, which is given the list. The host page sells
  them; the game only asks `kit.owns(id)` and handles `resume()`. The game is always
  fully playable with no item owned, and items never pay anything back.
- The source is read by machine before a game is shown: no page globals, no member
  looked up by a computed name, no `any`. TEMPLATE_RULES.md has the list.
- The game is scored for quality on six lines (world, play, feel, sound,
  presentation, fit) and must reach the bar on every one.

## This build: Rooftop

`src/game` is the live game **Rooftop**. It was taken file for file from
`identity-md-launches/launch-3782-build-browser-game-described` at commit `da2a717` and
committed alone as "live version". The only game change after that is in
`src/game/grade.ts`. `update()` now sets the `uRes`, `uTime` and `uHurt` uniforms through the
typed `uniforms` object declared in `createGrade()`, not through `pass.uniforms`. In
three 0.187, `ShaderPass` keeps a passed `ShaderMaterial`'s `uniforms` object as
`pass.uniforms` (same reference, no clone), so the picture and the play are unchanged.
`items.json` (`{ "items": [] }`), the title, the saved `best` key and every
`snapshot().stats` key are untouched.

`index.html` also gained a description, `og:title`, `og:image` and a favicon, both inline
`data:` SVGs, so no asset file was added. The publisher discards edits outside `src/game`.

### Install, preview, rebuild

```bash
npm ci                 # install the locked dependencies
npm run dev            # local dev server with hot reload
npx tsc --noEmit -p .  # typecheck
npm run build          # writes the static export to dist/ (relative ./assets URLs)
npx vite preview       # serve the built dist/ locally
```

`dist/` is committed with `git add -f dist` because `.gitignore` excludes it. Rebuild and
re-add it after any source change.

### Validation (what ran, and what did not)

These checks ran on a CPU-only Linux machine with no GPU, using headless Chromium with
SwiftShader WebGL.

- `npx tsc --noEmit -p .` passed with no errors.
- `npm run build` passed. The output is `dist/index.html` plus one JS bundle and one CSS
  bundle, with relative `./assets/` URLs.
- Playtest on the production export (Playwright, 640×360, kit quality Low):
  - The title loaded.
  - Play started a run.
  - Holding W moved the run on.
  - Escape paused it, and the run clock stayed frozen while paused.
  - Resume continued the run.
  - The on-screen pause button paused it again.
  - `audioPeak` was above 0 (0.046–0.052), so sound was playing.
  - All 18 `snapshot().stats` keys were reported.
  - There were no page errors, no console errors and no requests outside the local server.
- High-quality path: with the bloom, output and grade passes active, a run started and
  advanced with no page error.
- Untouched live build: built from the "live version" commit, it showed the same frame
  behaviour on the title screen.
- Not performed, because of this machine:
  - **30 fps at 1280×720.** Software WebGL draws the play scene at well under 1 fps there.
  - **Idle loss.** Checked from source only: the curfew starts at 90–110 s depending on
    difficulty, and the run is lost at 0 (`src/game/index.ts:833`), which is within 120 s.
  - **Restart without reload.** The kit's `startRun` calls `game.start`, which resets the
    run (`src/game/index.ts:479`). In the test, the headless browser closed itself after
    about a minute, before the Restart click.
  - **Touch and controller play.** The scripts are written but could not finish for the same
    reason.
  - Screenshots timed out.
- Design probe: `node .imd/reads/skills/design-critic/scripts/taste.mjs` ran. Its `render`
  check failed with "Target page, context or browser has been closed", for the same reason.
  No widths were measured.
- Better Interface review. The six domains were checked against source only; no rendered or
  contrast checks were made.
  - **Accessibility:** native buttons, `:focus-visible` outlines, an aria-labelled pause
    button and reduced motion (`grade.ts` freezes grain and hit smear) are present.
  - **Layout:** the safe-area insets and the three breakpoints are in `shell.css`.
  - **Writing:** the action labels (Play, Resume, Restart) are verbs.
  - **Typography:** the protected `shell.css` uses tracked uppercase labels and more than six
    font sizes (`shell.css:24,42-44,63`). This is MEDIUM against the design probe's rules,
    and was not fixed because the file is protected platform code outside this job's
    `src/game` scope.
  - **Colors:** the tokens come from `gameDefinition.theme`. Contrast over the moving scene
    was not measured.
  - **UI:** the shell is flat with translucent panels.
  - **Pages and metadata:** the head was missing a description, `og:` tags and a favicon.
    This was fixed in `index.html`.
  - **Remaining limits:** no screen-reader, native-zoom or physical-device session.
