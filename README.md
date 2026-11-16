# Jimmy Lee — Spatial Computing 3D Portfolio

A 100% WebGL three-dimensional personal portfolio for **Jimmy Lee (Li Jianming)** (`AI / 3D / Full-Stack Engineer`). Every visible graphic, monument heading, navigation keycap, data gauge, project sculpture, and contact portal is built as real 3D geometry inside React Three Fiber and Three.js.

## Live Deployment

- **GitHub Pages**: `https://lijianming0705-ai.github.io/jimmy-lee/`
- **Repository**: `https://github.com/lijianming0705-ai/jimmy-lee`

## Spatial Architecture

The site is structured as five 3D chambers connected along a sweeping S-curve transit conduit:

1. **01 ORIGIN**: Extruded beveled 3D `JIMMY LEE` monument, interactive Gyroscopic Neural Core, identity monolith, and 3D warp controls.
2. **02 ABOUT**: Architectural bio monolith, graduated hexagonal 3D metric pillars, and a 3D chrono-conduit timeline.
3. **03 SKILLS**: Four interactive polyhedral domain towers (`AI & AGENTS`, `3D & SPATIAL WEB`, `FULL-STACK CORE`, `CLOUD & INFRA`) with volumetric 3D energy gauges.
4. **04 PROJECTS**: Kinetic 3D diorama sculptures (`NEURALVOX 3D`, `AETHER AGENT OS`, `HYPERFLOW ENGINE`, `LUMINA SHADER LAB`) with an expandable 3D Holographic Inspection Stage.
5. **05 CONTACT**: Quantum Stargate emitter with interactive 3D communication totems for GitHub, clipboard email copy, and live signal pulse emission.

## Tech Stack

- **Core**: React 19, TypeScript, Vite 8
- **3D Engine**: Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`
- **State**: Zustand
- **Typography**: Local bundled `@fontsource/space-grotesk`, `@fontsource/jetbrains-mono`, and `helvetiker_bold.typeface.json` (zero external font/HDRI CDN dependencies)

## Customizing Content

All personal details, experience entries, skill levels, projects, and contact endpoints live in a single typed file:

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
