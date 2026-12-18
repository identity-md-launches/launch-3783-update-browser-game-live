# DESIGN.md: Rooftop

## Overview

Rooftop is a 3D browser game for Tokies. A courier runs, vaults and zip-lines across a
rain-soaked night city to deliver six parcels before the curfew siren. Everything the
player sees and hears is generated at run time in code. There are no image, model, font
or audio files.

The interface has two layers:

- **The platform shell** (`src/platform/shell.css`, `src/platform/kit/kit.ts`) is protected and
  shared by every Tokies game. It draws the title, pause, settings, controls and end screens,
  the HUD meters and counters, and the touch controls. Each game themes it through three
  colours.
- **The game** (`src/game/**`) owns the 3D world, the post-processing look (`src/game/grade.ts`),
  the HUD canvas drawing (`src/game/overlay.ts`, `src/game/hudroom.ts`) and the sound
  (`src/game/audio.ts`).

The picture is dark and wet, with cool shadows, warm lamplight and a cyan accent. The game
world stays the main subject. Interface surfaces are translucent panels laid over it.

## Colors

The theme is set in `gameDefinition.theme` (`src/game/index.ts`). The kit copies it onto
CSS custom properties (`src/platform/kit/kit.ts:95-97`):

| Token | Value | Role |
| --- | --- | --- |
| `--accent` | `#46e0ff` | Tagline, focus outlines (`.toki-button:focus-visible`), primary touch button border, meter fills |
| `--ink` | `#e8eef8` | All text, button text, crosshair, hover borders |
| `--surface` | `#0a0f1c` | Page background, translucent panels (`color-mix(... var(--surface) 70-78%, transparent)`) |

The defaults in `shell.css:7` (`#ffd166 / #f2efe6 / #0c0e13`) are used only until the theme loads.

Colours inside the 3D picture come from `src/game/grade.ts`. It applies a split tone (teal
shadows, sodium-amber highlights), a lens vignette that darkens the edges to 62 %, film grain
(`uGrain` 0.035) and a little chromatic fringing (`uFringe` 0.0012). When the courier is hit,
`uHurt` drains the colour and widens the fringe. With reduced motion turned on, the grain holds
still and a hit does not smear the edges. The same `--surface` navy is the page's
`theme-color` (`index.html`).

The contrast of text over the moving 3D scene has not been measured (see README, Validation).

## Typography

- Family: `ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif` (`shell.css:15`).
  This is the system stack. No font files are loaded.
- Body: 500 weight, 15px, line-height 1.45.
- Title `h1`: 800 weight, `clamp(40px, 9vw, 92px)`, uppercase, line-height .92.
- Screen headings `h2`: 800 weight, 34px. On the end screen they use `clamp(28px, 5vw, 46px)`.
- Buttons and segments: 700 weight, uppercase, letter-spacing .14em.
- Labels, meters and table heads: 11–12px uppercase, letter-spacing .12–.14em.
- Numbers (score, counters, results) use `font-variant-numeric: tabular-nums` so they do not
  jitter as they change.
- Text drawn on the HUD canvas by the game uses the sizes set in `src/game/overlay.ts`.

## Layout

- Screens (`#toki-screen`) fill the view. The panel (`.toki-panel`) is `min(520px, 100%)` wide
  and its padding is `clamp(16px, 5vw, 64px)` plus the safe-area insets (`--safe-*`).
- Pause, settings and controls are centred over a 78 % surface wash. The title and end
  screens sit at the top-left so the world stays visible.
- Spacing steps are 6, 10, 12, 14 and 16px (`.toki-row`/`.toki-column` gap 10, panel gap 14).
- The HUD canvas is placed from `kit.hud.layout()` every frame. That gives the kit's own pieces,
  the safe insets and the free area, so game text never sits under a meter or a touch button.
- Breakpoints (`shell.css`):
  - `max-width: 600px` and portrait: compact counters (18px), and the speech line moves up
    beside the meters.
  - `max-height: 500px` and landscape: a smaller title and headings (sized in `vh`) and touch
    buttons at 46px tall.
  - `max-height: 300px` and landscape: further compaction.
- Render targets take their size from `renderer.getDrawingBufferSize()` (`src/game/index.ts`,
  `render`). The game never sets the pixel ratio; the kit owns it.

## Elevation & Depth

The system is flat. Panels are translucent tints of `--surface` over the live 3D scene, with
1px borders at 35 % ink. Only the crosshair has a shadow (a 2px black ring). Depth comes from
the world itself: fog, bloom (`UnrealBloomPass`, strength .65) and the vignette in
`grade.ts`.

## Shapes

- Buttons and segments are square-cornered rectangles with 1px borders.
- The speech bubble and meter track have a 4px radius, and the pause button 8px.
- Touch buttons have a 12px radius. The joystick ring (112px) and knob (44px) are circles.

## Components

All of these come from the protected kit. A game uses them through `GameDefinition` and the
`Kit` API in `src/platform/kit/types.ts` and does not restyle them.

- **Button** (`.toki-button`, `.toki-primary`): Play, Resume, Restart, Play again, Settings,
  Controls, Back. These are native `<button>` elements with a visible `:focus-visible` outline
  in `--accent`. Enter activates the primary action.
- **Segment** (`.toki-segment`, `aria-pressed`): the choices for difficulty, quality and other
  options.
- **Meter and counter** (`.toki-meter`, `.toki-counter`): health, progress and the numeric
  stats the game reports.
- **Touch controls** (`.toki-touch-*`, `.toki-stick`): one button per action named in
  `gameDefinition.actions` (Jump, Sprint, Zip, Shove, Flare), plus a virtual stick.
- **Pause button** (`#toki-pause-button`, `aria-label="Pause"`): shown on touch.
- **Grade pass** (`src/game/grade.ts`, `createGrade()`): the game's own final image pass. It
  returns `{ pass, update(width, height, time, hurt, reducedMotion) }`. `update` writes
  `uRes`, `uTime` and `uHurt` through the typed `uniforms` object declared in `createGrade`,
  never through `pass.uniforms`. That object is the same one the `ShaderMaterial` and
  `ShaderPass` read.

## Do's and Don'ts

- Do theme the shell only through `gameDefinition.theme`. Don't restyle `.toki-*` classes.
- Do generate every texture, mesh and sound in code (`citytex.ts`, `textures.ts`, `audio.ts`).
- Do write shader uniforms through the typed object you created. Don't index `pass.uniforms`
  or `material.uniforms` for a new pass.
- Do place HUD drawing from `kit.hud.layout()` read each frame. Don't hard-code screen corners.
- Don't add asset files, dependencies, page globals or network requests.
- Recipe for a new post effect: create the uniforms as a typed `const`, pass them to
  `new THREE.ShaderMaterial({ uniforms, ... })`, wrap it in a `ShaderPass`, add the pass in
  `render` in `src/game/index.ts` before `grade.pass`, and update the typed uniforms each
  frame.
