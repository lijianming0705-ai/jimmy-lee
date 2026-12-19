# Jimmy Lee — L'Atelier Spatial (Alphonse Mucha Edition)

An Alphonse Mucha Art Nouveau (`Le Style Mucha`, 1897–1902) 2D-illustrated 3D spatial theatre portfolio for **Jimmy Lee (Li Jianming)** (`AI / 3D / Full-Stack Engineer`). Built as a GPU-accelerated *Théâtre d'Optique* where five gilded lithograph proscenium arches recede along a curved Z-axis corridor.

## Live Deployment

- **GitHub Pages**: `https://lijianming0705-ai.github.io/jimmy-lee/`
- **Repository**: `https://github.com/lijianming0705-ai/jimmy-lee`

## Spatial Architecture & 6-Plane Layer Theatre

Five polyptych chambers are placed in CSS 3D space and navigated along a smooth Catmull-Rom camera spline:

1. **I · L'ÉVEIL (Origin — 序章 · 晨曦)**: Allegorical lithograph muse centerpiece, gilded identity cartouche, and atelier entry controls.
2. **II · L'ESPRIT (About — 生平 · 昼光)**: Architectural bio, graduated metric pillars, and three-era illuminated chronicle timeline.
3. **III · LES QUATRE ARTS (Skills — 四艺 · 造物)**: Four interactive arched domain cards (`AI & AGENTS`, `3D & SPATIAL WEB`, `FULL-STACK CORE`, `CLOUD & INFRA`) with filigree proficiency gauges.
4. **IV · LA GRANDE EXPOSITION (Projects — 博览 · 暮梦)**: Four 1900 Exposition poster cards featuring engraved copperplate `ProjectDiagramSVG` plates and a native `<dialog>` inspection folio (`NEURALVOX 3D`, `AETHER AGENT OS`, `HYPERFLOW ENGINE`, `LUMINA SHADER LAB`).
5. **V · L'ASTROLABE (Contact — 星盘 · 通信)**: Zodiac correspondence sanctuary with one-click email copy, GitHub portal links, and an interactive Astral Resonance halo pulse.

Every chamber separates into **6 physical Z-depth planes** (vellum sunburst `-320px`, Byzantine halo `-180px`, allegorical lithograph `-60px`, interactive proscenium `0px`, gilded cartouche `+90px`, botanical foreground `+170px`) driven by zero-re-render pointer parallax. Toggle **`三维层析` / `剧场正视`** (or press **`L`**) to rotate the active chamber into an oblique museum diorama revealing all 6 depth plaques.

## Modern Web Standards

- **GPU-Accelerated 3D CSS Camera Rig**: Damped `requestAnimationFrame` Catmull-Rom spline flight with pointer-driven parallax via `--pointer-x` / `--pointer-y` custom properties.
- **View Transitions API**: Directional `forward` / `backward` chamber navigation transitions and shared poster-to-folio morphs, with graceful fallback and post-transition keyboard focus routing.
- **Native `<dialog>` Top Layer**: `ProjectFolioDialog` uses `showModal()`, `closedby="any"` (with Safari pointer outside-click fallback), `overscroll-behavior: contain`, and `@starting-style` transitions.
- **Accessibility & Motion Safety**: Dedicated `Pause Motion` / `Resume Motion` control (WCAG 2.2.2), full `prefers-reduced-motion: reduce` support, `inert` on off-stage chambers, and semantic `.sr-only` content summary.
- **Bundled Typography**: Local `@fontsource/cinzel-decorative` and `@fontsource/cormorant-garamond` (zero external font CDNs).

## Keyboard & Controls

- **Scroll / Touch Swipe**: Glide smoothly along the Z-corridor
- **Keys `1`–`5` / Arrow Keys / PageUp & PageDown**: Jump or step between chambers
- **Key `L`**: Toggle **`三维层析`** (3D Exploded Layer View)
- **Key `Esc`**: Close the open project folio dialog

## Customizing Content

All personal details, experience entries, skill domains, projects, chamber metadata, and palettes live in a single typed file:

- [`src/data/profile.ts`](src/data/profile.ts)

## Local Development

```bash
npm install
npm run dev
```

Build and preview production output:

```bash
npm run build
npm run preview
```
