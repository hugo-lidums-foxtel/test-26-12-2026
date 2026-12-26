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
- **Phones come first.** Inline styles are the phone layout, and `wide(c, selector, css)` adds what changes above 720px. Never do it the other way round: the Gmail app with a non-Google account, Gmail in a phone browser and Samsung Mail with an Outlook account ignore the `<style>` block, so they show whatever is inline.
- Put things side by side with `cols()`, which stacks on a phone. Never stack table cells with `display:block`, because some versions of the Outlook phone app ignore it. Use `swap(phone, desktop, word)` only when the artwork itself differs, and `deskOnly()` for text that phones leave out.
- Never set a `width` attribute above 320 outside `mso()`. Samsung Mail zooms the whole email out to fit it. `img()` handles this.
- Classic Outlook on Windows draws emails with Word. It ignores padding on anything except a table cell, margins on tables, `max-width`, background images and rounded corners. In `js/blocks.js`, space text with `P(..., {top, bot})`, and use `box()` for padding, `gap()` for space, `cap()` for a maximum width and `btn()` for buttons. Never rely on padding on a `<div>`, `<p>` or `<a>` there. When a cell's padding differs on a phone, `gut()` and `pads(phone, desktop)` give Outlook the desktop one. From `wide()`, it only picks up text size, line height and alignment.
- CSS gradients do not work in any version of Outlook, and Gmail on Android breaks them when they are inline. Add them with `c.fx.set(class, [desktop, phone])`, which puts them in their own `<style>` block, and set a solid background colour inline.
- Write every background picture with `back()`, never by hand. Gmail with a non-Google account, or in a phone browser, ignores `background-size` and only reads the size inside `background`. Yahoo does the opposite. `back()` writes both.
- The fade on Full image and the glows on Spotlight and Show colour wash are drawn by code until `soft_fade` and `soft_glow` in `logos` (`js/blocks.js`) have links. With links they become see-through pictures (`img/soft_fade.png`, `img/soft_glow.png`), which newer Outlooks can show.
- Pictures used in emails are hosted in the Braze media library. Never link an email to a picture on this site: GitHub Pages isn't meant for it, and its address has a person's name in it.
- Never put text over a photo. A fade is decoration, not what makes text readable.
- Image `width` plus its cell's padding must fit the column. Classic Outlook widens the whole email if it doesn't.
- `mso()` is for classic Outlook only and `notMso()` is for everything else. Conditional comments can't nest, so each one flattens whatever it wraps. Always use the helpers, never hand-written comments.
- Everything is at most 700px wide, with the phone layout at 720px and below. Check both every time, and check the phone layout with the `<style>` blocks deleted: it should look the same, apart from gradients.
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
1. Open the builder and try the change on desktop and mobile, with a real title picked. The preview is a browser, so it cannot show Outlook problems: for any change to `js/blocks.js`, also check Outlook and Gmail with Inbox Vision in Braze.
2. Check the browser console for errors.
3. Show the person what changed and get their OK before pushing to `main`.
