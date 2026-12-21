![Super Scarlet — personal portfolio](./cover.svg)

[**Visit the live portfolio ↗**](https://portfolio-showcase-scarletzhan0724.replit.app/)

I studied music business, so I gave my portfolio a record player. Click the vinyl to put on some music while you look around.

The site switches between English and Chinese. Pick a project to explore how I work, from growing a community for theatergoers to figuring out what happens when a kitchen orders carrots by the piece and a recipe calls for grams.

### Three places to start

- **Marketing & User Engagement** · See the campaigns and creative work behind Theatr and JAMBOX.
- **Workflow Automation** · Change the number of meals in the sample calculator and see how ingredient quantities and costs respond. Try a missing price or a mismatched unit.
- **Research & Product Experiments** · Explore the Netflix catalog visuals or open [StageSignal](https://jiani-zhan.github.io/stagesignal-studio/) for a closer look at music markets.

### Two data projects you can explore

**[Cornell Dining · Power BI](./AnalyticsStudies.tsx)**  
Which dining hall offered the most variety? Across ten halls during October 19–25, 2026, Morrison led on menu entries (881), while Becker led on distinct names (245). Try **Lunch → Distinct names** to see Okenshields take first place with 157. Different hours and numbers of meal sessions affect these comparisons.

I used a five-table Power BI model and three DAX measures to separate scheduled meals, menu entries and distinct items. The browser version uses aggregates from the report. Of 159 scheduled meals, 157 had menu entries. The [published menus](https://now.dining.cornell.edu/) include drinks and condiments and describe plans, not sales.

**[Netflix catalog · Tableau](./NetflixCatalogProject.tsx)**  
Why did recorded additions drop by 137 between 2019 and 2020? Film additions fell from 1,424 to 1,284, while TV additions rose from 592 to 595. I counted titles by date added in a September 2021 snapshot of 8,807 titles. The data cannot establish net catalog growth or viewer demand.

The [five visualizations](./NetflixCatalogVisuals.tsx) use unique title IDs within each group. A co-production can contribute to multiple countries, so country totals cannot be summed to estimate catalog size.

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
