# Akanksha's Birthday Surprise 🎂

A responsive, 10-scene birthday adventure built with React, Vite, Motion, Lucide React, CSS, and SVG.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Add Akanksha's photos

1. Create `public/images/` if it does not exist.
2. Add four image files named `rohit-1.jpg`, `rohit-2.jpg`, `rohit-3.jpg`, and `rohit-4.jpg`.
3. Keep the filenames or change the `src` values and captions in `src/data/photos.js`.
4. JPG, PNG, and WebP all work. If an image path is wrong or a file is missing, a designed placeholder is shown instead of a broken-image icon.

Files in `public/` are referenced from the site root, so use `/images/rohit-1.jpg`, not `public/images/rohit-1.jpg`.

## Customize birthday content

- Balloon messages and flower wishes: `src/data/messages.js`
- Birthday letter: edit `birthdayLetter` in `src/data/messages.js`
- Photo captions and paths: `src/data/photos.js`
- Colors, typography, shadows: CSS variables at the top of `src/styles/global.css`
- Layouts and scene illustrations: `src/styles/responsive.css`
- Scene progression and restart behavior: `src/App.jsx` and `src/hooks/useBirthdayExperience.js`

## Build and preview production

```bash
npm run build
npm run preview
```

## Interaction flow

Curtains → gift → intro → draggable arrow/heart → celebration → bouquet → cake slice → three balloons → photo gallery/lightbox → birthday letter → teddy hug.

The heart scene requires an actual drag and release. On release after a sufficient pull, the heart pops and a continue button appears. Balloons unlock messages independently, and the next button appears only after all three are popped. Restart resets every scene state.

The bouquet, cake, curtains, balloons, and teddy are original CSS/SVG illustrations; no stock image assets are required. Google Fonts are loaded online, with system font fallbacks if unavailable.
