# Jimmy Lee — L'Atelier Spatial (Alphonse Mucha Edition)

An Alphonse Mucha Art Nouveau (`Le Style Mucha`, 1897–1902) 2D-illustrated 3D spatial theatre portfolio for **Jimmy Lee (Li Jianming)** (`AI / 3D / Full-Stack Engineer`). Built as a GPU-accelerated *Théâtre d'Optique* where five gilded lithograph proscenium arches recede along a curved Z-axis corridor.

## Live Deployment

- **GitHub Pages**: `https://lijianming0705-ai.github.io/jimmy-lee/`
- **Repository**: `https://github.com/lijianming0705-ai/jimmy-lee`

## 4-Language Support (`zh` / `en` / `ko` / `ja`)

Full localization covers all five chambers, project folio plates, HUD chrome, 3D depth plaques, `<html lang>`, meta tags, and semantic `.sr-only` summaries:

- Switch live from the top-right Art Nouveau switcher (**中文 / English / 한국어 / 日本語**; compact **中 / EN / 한 / 日** on smaller screens).
- Override initial language via URL query parameter: `?lang=zh`, `?lang=en`, `?lang=ko`, or `?lang=ja` (persisted in `localStorage` under `mucha-atelier-locale`, defaulting to browser language or `zh`).

## Spatial Architecture & 6-Plane Layer Theatre

Five polyptych chambers are placed in CSS 3D space and navigated along a smooth Catmull-Rom camera spline:

1. **I · L'ÉVEIL (Origin — 序章 · 晨曦)**: Allegorical lithograph muse centerpiece, gilded identity cartouche, and atelier entry controls.
2. **II · L'ESPRIT (About — 生平 · 昼光)**: Architectural bio, graduated metric pillars, and three-era illuminated chronicle timeline.
3. **III · LES QUATRE ARTS (Skills — 四艺 · 造物)**: Four interactive arched domain cards (`AI & AGENTS`, `3D & SPATIAL WEB`, `FULL-STACK CORE`, `CLOUD & INFRA`) with filigree proficiency gauges.
4. **IV · LA GRANDE EXPOSITION (Projects — 博览 · 暮梦)**: Four 1900 Exposition poster cards featuring engraved copperplate `ProjectDiagramSVG` plates and a native `<dialog>` inspection folio (`NEURALVOX 3D`, `AETHER AGENT OS`, `HYPERFLOW ENGINE`, `LUMINA SHADER LAB`).
5. **V · L'ASTROLABE (Contact — 星盘 · 通信)**: Zodiac correspondence sanctuary with one-click email copy, GitHub portal links, and an interactive Astral Resonance halo pulse.

Every chamber separates into **6 physical Z-depth planes** (vellum sunburst `-320px`, Byzantine halo `-180px`, allegorical lithograph `-60px`, interactive proscenium `0px`, gilded cartouche `+90px`, botanical foreground `+170px`) driven by zero-re-render pointer parallax. Toggle **`三维层析` / `剧场正视`** (or press **`L`**) to rotate the active chamber into an oblique museum diorama revealing all 6 depth plaques.

## Performance & Mobile Optimization

- **Responsive WebP Lithographs**: Dual-resolution `<picture>` plates (`864×1152` & `432×576` WebP with PNG fallback) with LCP `fetchPriority="high"` strictly on Chamber I's hero portrait and lazy decoding elsewhere.
- **Demand-Driven `rAF` Camera Rig**: Animation loop automatically sleeps at 0% idle CPU once settled and pauses on `visibilitychange`, waking immediately on store updates, pointer movement, or resize. Offscreen chambers disable `will-change` and skip per-frame Gaussian blurs.
- **Zero-GC Gold Dust Canvas**: Cached RGB colors, layered arc motes, DPR capping on mobile, and automatic visibility pausing.
- **Mobile Portrait Browsing**: Centered straight-on 3D corridor scaling, safe-area inset HUD (`viewport-fit=cover`), inner scrollable `[data-chamber-scroll="true"]` chamber panels, and smart touch gestures (horizontal swipe switches chambers, vertical drag scrolls inner content with edge-overscroll handoff, or scrubs & snaps when no inner overflow).

## Modern Web Standards

- **View Transitions API**: Directional `forward` / `backward` chamber navigation transitions and shared poster-to-folio morphs, with graceful fallback and post-transition keyboard focus routing.
- **Native `<dialog>` Top Layer**: `ProjectFolioDialog` uses `showModal()`, `closedby="any"` (with Safari pointer outside-click fallback), `overscroll-behavior: contain`, and `@starting-style` transitions.
- **Accessibility & Motion Safety**: Dedicated `Pause Motion` / `Resume Motion` control (WCAG 2.2.2), full `prefers-reduced-motion: reduce` support, `inert` on off-stage chambers, and localized `.sr-only` content summary.
- **Bundled Typography**: Local `@fontsource/cinzel-decorative` and `@fontsource/cormorant-garamond` paired with graceful CJK serif stacks (zero external font CDNs).

## Keyboard & Touch Controls

- **Desktop Scroll / Keys `1`–`5` / Arrow Keys / PageUp & PageDown**: Navigate smoothly along the Z-corridor
- **Mobile Horizontal Swipe**: Step to the next or previous chamber
- **Mobile Vertical Drag**: Scroll inner chamber content naturally (overscroll at top/bottom advances chambers; scrubs & snaps on compact chambers)
- **Key `L`**: Toggle **`三维层析`** (3D Exploded Layer View)
- **Key `Esc`**: Close the open project folio dialog

## Customizing Content

All localized copy, experience entries, skill domains, projects, chamber metadata, and palettes live in:

- [`src/data/profile.ts`](src/data/profile.ts) — Base structural metadata, palettes, and asset paths
- [`src/data/i18n.ts`](src/data/i18n.ts) — Complete `zh` / `en` / `ko` / `ja` translation bundles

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
