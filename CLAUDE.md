# BINGE email builder

A static web page for building BINGE emails and copying the finished HTML into Braze. No build step, no packages. GitHub Pages serves the `main` branch, so **a push to `main` updates the live site within minutes**.

## Files
- `index.html`: the page. Loads the scripts below in this order.
- `js/blocks.js`: every header, hero and row, as email HTML with Liquid. Most design changes happen here.
- `js/email.js`: the email itself. Templates, `build()`, which writes the Liquid HTML, the preview, and `canon()` and `tidy()` for saved designs. It never touches the page.
- `js/canvas.js`: the live email in the middle of the editor. Updates only the blocks that changed, and handles typing in the email.
- `js/app.js`: the editor. Sections, settings, galleries, title picker, undo and saved designs.
- `js/storage.js`: keeps saved designs in the browser (localStorage). Nothing is sent to a server.
- `js/samples.js`: sample shows for previewing automatic rows, and the list of images.
- `js/liquid.js`: the LiquidJS library, used for the preview. Do not edit.
- `css/builder.css`: styles for the builder app, not the emails.
- `img/thumbs/`: pictures in the pickers, named `head_ID.jpg` and `hero_ID.jpg`.

## Run it
`python3 -m http.server 8000`, then open http://localhost:8000. Opening `index.html` directly also works.

## Adding a block
- Header or hero: add an entry to `headers` or `heroes` in `js/blocks.js`, add its picture to `img/thumbs/`, and list that picture in `IMG` in `js/samples.js`.
- Every hero also needs an entry in `PAIR` in `js/blocks.js`: where its logo goes, which logo styles stay readable on it, and which header bars suit it.
- Row: add an entry to `rows` in `js/blocks.js` and an icon to `ICON` in `js/email.js`.
- To retire a design, add `old:1` to its entry. It leaves the pickers, but saved designs that use it still open. Never delete an entry.
- Before adding a design, check whether an existing one could do the job with another background. `bgs` lists the backgrounds a hero offers, default first.
- HERO-20 is the text-first hero: words, a button and optional artwork. Use `heroN()` for the number of titles a hero needs, not `h.n`, and `pairOf()` for its logo and bars.
- Text sections (`layout:'text'`) are drawn by `textRow()` in `js/blocks.js`. One with nothing in it is left out of the copied HTML.
- IDs are permanent. Saved designs refer to them, so never rename or reuse one. Codes look like HERO-11, ROW-04, HEAD-02.
- If you change the shape of saved state, update `canon()` and `tidy()` in `js/email.js` so older designs still open.

## Editor
- Inbox preview sets the preview text (`pre`). When it is empty, the text comes from the hero. The subject line is written in Braze.
- `theme:null` means as designed: white for the White feature hero, dark for the rest.
- An email shows one BINGE logo at the top: on the hero (the default) or in a bar above it, never both.
- `build(design, true)` marks blocks with `<!--@key-->` and editable text with `data-e`. Those marks are for the canvas only and must never reach the copied HTML.
- After changing any `js` or `css` file, raise the `?v=` number in `index.html` so browsers fetch the new one.

## Email rules
- The output must work in Gmail, Apple Mail and Outlook: tables for layout, styles written inline, images with `alt` text, and an Outlook fallback wherever a background image is used.
- Everything is 700px wide on desktop and stacks at 720px and below. Check both every time.
- Keep the email under 102 KB, which is where Gmail cuts it off. The builder shows the size.
- The copied HTML runs in Braze Liquid. Use only basic filters (`split`, `slice`, `append`, `times`, `divided_by`, `floor`, `date`). Round after dividing, because LiquidJS and Braze divide differently.
- Every link to BINGE (shows, movies, logos, buttons) needs `universal="true"` on its `<a>` tag, so it opens the app on phones when Braze sends through SendGrid. In `js/blocks.js`, use `APP`. Custom button links get it only when the address is on binge.com.au. Never add it to Help, Notification preferences, Unsubscribe or links to other sites.
- Never remove the unsubscribe or notification preferences links.

## Design rules
- Buttons are white on dark or coloured backgrounds, and dark on white.
- Show colours are for accents and soft glows, not large flat blocks.
- Text needs a contrast of at least 4.5:1 against what is behind it, whatever the show colour.
- Fades should be long and gradual, with no visible edge.
- Copy is plain and professional. No cliches, no gimmicks.
- Use the existing colour sets (`DARK`, `LIGHT`, `GRAD`) and helpers in `js/blocks.js` before adding new ones.

## This repo is public
Never commit customer data, catalog exports, API keys, passwords or internal documents.

## Before pushing
1. Open the builder and try the change on desktop and mobile, with a real title picked.
2. Check the browser console for errors.
3. Show the person what changed and get their OK before pushing to `main`.
