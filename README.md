# Surya Pratap Singh — Portfolio

A monochrome, 3D-animation-led personal portfolio for **Surya Pratap Singh**,
Frontend & Backend Developer and first-year B.Tech CSE (AI & ML) student at
DDU Gorakhpur University. Built with plain HTML, CSS and JavaScript —
no frameworks, no build step.

## Files

| File | What it does |
| --- | --- |
| `index.html` | All the text, sections and links |
| `style.css` | Colours, layout, typography and CSS animations |
| `script.js` | 3D scroll depth, tilt cards, phone showcase, counters, cursor effects, FAQ and the contact form |
| `README.md` | This file |

Each file starts with a short **HOW TO EDIT** comment block explaining
where to change text, links, colours and animation speeds.

## Deploy on Vercel

**Option 1 — drag and drop (fastest)**

1. Unzip `Surya_Portfolio_Vercel.zip`.
2. Go to [vercel.com/new](https://vercel.com/new) and sign in.
3. Drag the unzipped folder onto the page (or use "Upload" and select it).
4. Click **Deploy**. Vercel serves `index.html` automatically — no settings needed.

**Option 2 — from GitHub**

1. Push these files to a GitHub repository.
2. On Vercel, choose **Add New → Project** and import the repository.
3. Leave the framework preset as **Other** and click **Deploy**.
4. Every future push to the repository redeploys the site automatically.

## Edit the content

- **Text and links:** open `index.html`, press Ctrl+F, search for the words
  you see on the page, and change the text between `>` and `<`.
- **Colours and spacing:** open `style.css` and change the values under
  "Design tokens" at the top (`--black`, `--grey`, and so on).
- **Email address:** search for `codesurya.io@gmail.com` in `index.html`
  and `script.js` and replace it everywhere.
- **Animation speed:** `script.js` marks the timing numbers with comments.

## Notes

- The contact form opens the visitor's own email app with the message
  filled in. Nothing is sent to a server and no data is collected.
- Fonts load from Google Fonts (Inter + Instrument Serif). If they cannot
  load, the site falls back to clean system fonts.
- Animations respect the visitor's "reduce motion" system setting.

© 2026 Surya Pratap Singh

## The 3D effects (where to tweak them)

- **Hero blob, headings, project cards, phone:** scroll-linked 3D lives in
  the "3D DEPTH SYSTEM" block at the bottom of `script.js`. Bigger degree
  numbers = stronger tilt.
- **Tilt cards:** search `rotateX` in `script.js` (the 11 / 13 numbers are
  the tilt strength).
- **Phone screens:** the four `.phone-state` blocks in `index.html` cycle
  every 2100 ms — edit their text freely, keep the class names.
- **Blob colours:** search "Premium gold-chrome blob" in `style.css`.
