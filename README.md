# Cozy Cup Designer

An interactive 3D space planner for a coffee shop, built with React, TypeScript, and React Three Fiber. Adjust layout settings and see a stylized 3D cafe — counter, fireplace nook, communal table, and booth seating — update live alongside its JSON scene schema.

![Cozy Cup Designer layout](/docs/screenshot.png)

## Features

- **Live 3D viewport** — orbit-controlled Three.js scene of a cafe floor with brick walls, wood flooring, hanging Edison bulbs, and a flickering fireplace.
- **Layout controls** — sliders for space width, brick wall intensity, and floor warmth that update the scene in real time.
- **Element library & scene tree** — select zones (counter, nook, communal table, booths) to highlight them in the viewport.
- **Scene schema panel** — view the current configuration as syntax-highlighted JSON, kept in sync with your edits.

## Tech Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for tooling and dev server
- [Three.js](https://threejs.org/) via [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) and [@react-three/drei](https://github.com/pmndrs/drei)
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [lucide-react](https://lucide.dev/) for icons

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

### Other scripts

```bash
npm run build    # type-check and build for production
npm run preview  # preview the production build locally
```

## Project Structure

```
src/
├── App.tsx                  # Top-level layout: nav, panels, viewport
├── sceneConfig.ts           # Scene config types, initial data, element library
├── components/
│   ├── TopNav.tsx           # App header and navigation
│   ├── LeftPanel.tsx        # Layout sliders, element library, scene tree
│   ├── CodePanel.tsx        # Live JSON schema view
│   ├── Viewport.tsx         # Canvas setup, camera, orbit controls
│   ├── CafeScene.tsx        # 3D scene: floor, walls, zones, lighting
│   ├── Slider.tsx           # Reusable labeled slider control
│   └── AccordionSection.tsx # Collapsible panel section
```
