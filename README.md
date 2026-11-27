# Survive Every Era: animation project

Remotion (React) project for the channel's 2D explorer character. Every video uses the same character file, so he looks identical in all videos.

## Character ko kaise use karein

```tsx
import { Character } from "./character/Character";

<Character action="walk" view="side" expression="happy" x={600} y={1000} scale={1.5} />
```

- `action`: `idle`, `wave`, `walk`, `talk`, `jump`
- `view`: `front`, `threeQuarter`, `side`, `back`
- `expression`: `happy`, `excited`, `surprised`, `scared`, `worried`, `determined`, `thinking`
- `x`, `y`: feet position in pixels (video is 1920 x 1080)
- `flip`: face the other way
- `pose`: override any joint, e.g. `{ armR: -90 }`

## Files

- `src/character/rig.ts`: how he looks. **Don't change this** unless you want to change him in every video.
- `src/character/poses.ts`: animations (walk, wave, talk, jump, blink).
- `src/scenes/`: scenes. `DemoScene.tsx` is a 13 second example to copy. `DesertBackdrop.tsx` is a sample era background.
- `CharacterSheet` still: all angles and expressions, to check he still looks right.

## Commands

```bash
npm i
npm run dev                                 # preview in browser (Remotion Studio)
npx remotion render DemoScene out/demo.mp4  # render a video
npx remotion still CharacterSheet out/sheet.png
```
