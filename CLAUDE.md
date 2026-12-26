# BINGE email builder

A static web page for building BINGE emails and copying the finished HTML into Braze. No build step, no packages. GitHub Pages serves the `main` branch, so **a push to `main` updates the live site within minutes**.

## Files
- `index.html`: the page. Loads the scripts below in this order.
- `js/blocks.js`: every header, hero and row, as email HTML with Liquid. Most design changes happen here.
- `js/app.js`: state, controls, preview, title picker, saved designs, and `build()`, which puts the email together.
- `js/storage.js`: keeps saved designs in the browser (localStorage). Nothing is sent to a server.
- `js/samples.js`: sample shows for previewing automatic rows, and the list of images.
- `js/liquid.js`: the LiquidJS library, used for the preview. Do not edit.
- `css/builder.css`: styles for the builder app, not the emails.
- `img/thumbs/`: pictures in the pickers, named `head_ID.jpg` and `hero_ID.jpg`.

## Run it
`python3 -m http.server 8000`, then open http://localhost:8000. Opening `index.html` directly also works.

## Adding a block
- Header or hero: add an entry to `headers` or `heroes` in `js/blocks.js`, add its picture to `img/thumbs/`, and list that picture in `IMG` in `js/samples.js`.
- Row: add an entry to `rows` in `js/blocks.js` and an icon to `ICON` in `js/app.js`.
- IDs are permanent. Saved designs refer to them, so never rename or reuse one. Codes look like HERO-11, ROW-04, HEAD-02.
- If you change the shape of saved state, update `canon()` and `tidy()` in `js/app.js` so older designs still open.

## Email rules
- The output must work in Gmail, Apple Mail and Outlook: tables for layout, styles written inline, images with `alt` text, and an Outlook fallback wherever a background image is used.
- Everything is 700px wide on desktop and stacks at 720px and below. Check both every time.
- Keep the email under 102 KB, which is where Gmail cuts it off. The builder shows the size.
- The copied HTML runs in Braze Liquid. Use only basic filters (`split`, `slice`, `append`, `times`, `divided_by`, `floor`, `date`). Round after dividing, because LiquidJS and Braze divide differently.
- Never remove the unsubscribe or notification preferences links.

## Design rules
- Buttons are white on dark or coloured backgrounds, and dark on white.
- Show colours are for accents and soft glows, not large flat blocks.
- Fades should be long and gradual, with no visible edge.
- Copy is plain and professional. No cliches, no gimmicks.
- Use the existing colour sets (`DARK`, `LIGHT`, `GRAD`) and helpers in `js/blocks.js` before adding new ones.

## This repo is public
Never commit customer data, catalog exports, API keys, passwords or internal documents.

## Before pushing
1. Open the builder and try the change on desktop and mobile, with a real title picked.
2. Check the browser console for errors.
3. Show the person what changed and get their OK before pushing to `main`.
