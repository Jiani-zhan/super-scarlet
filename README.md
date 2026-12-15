![Super Scarlet — personal portfolio](./cover.svg)

[**Visit the live portfolio ↗**](https://portfolio-showcase-scarletzhan0724.replit.app/)

I studied music business, so I gave my portfolio a record player. Click the vinyl to put on some music while you look around.

The site switches between English and Chinese. Pick a project to explore how I work, from growing a community for theatergoers to figuring out what happens when a kitchen orders carrots by the piece and a recipe calls for grams.

### Three places to start

- **Marketing & User Engagement** · See the campaigns and creative work behind Theatr and JAMBOX.
- **Workflow Automation** · Change the number of meals in the sample calculator and see how ingredient quantities and costs respond. Try a missing price or a mismatched unit.
- **Research & Product Experiments** · Explore the Netflix catalog visuals or open [StageSignal](https://jiani-zhan.github.io/stagesignal-studio/) for a closer look at music markets.

### Run locally

Use Node.js 22 or newer with npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to create a static build in `dist/`, then `npm run preview` to check it.

### Inside the project

The interface uses React, TypeScript, Tailwind CSS and Framer Motion. Start in `home.tsx` for navigation and audio, `i18n.tsx` for shared copy, and `menu-automation-model.ts` for the sample calculator.

This repository contains the portfolio front end. Photos and audio load from my existing Replit site, and fonts load from Google Fonts, so the full experience needs an internet connection. The calculator uses sample inputs. The original business workbook is not included.
