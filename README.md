# Hetvi's 22nd Birthday Website

A responsive, one-page birthday surprise made for Hetvi's birthday on **29 December 2026**. It includes a countdown, photo-memory gallery, personal letter, interactive candles and a closing birthday message.

## Open it
1. Extract the ZIP.
2. Open the `Hetvi_Birthday_Website` folder.
3. Double-click `index.html` to preview it in Chrome/Edge. Internet is needed for Google Fonts; the site itself works locally without a server.

## Change the personal details
Open `index.html` in Antigravity (or VS Code). Use Find (`Ctrl+F`) to locate the exact text below:
- `Hetvi` — change the name wherever it appears.
- `22` / `TWENTY TWO` — change the age if needed.
- `29 DECEMBER 2026` and `2026-12-29T00:00:00+05:30` — birthday display and countdown target.
- `birthday-message`, `birthday-message-2`, `birthday-message-3` — replace the three paragraphs with your own message.
- `your best friend` — change the sign-off.

## Add your real photos permanently
1. Choose 4 photos and rename them exactly `photo-1.jpg`, `photo-2.jpg`, `photo-3.jpg`, `photo-4.jpg` (or keep their extensions and update the matching `src` in `index.html`).
2. Copy them into `assets/memories/`.
3. In `index.html`, the gallery image paths are `assets/memories/photo-1.jpg` through `photo-4.jpg`.
4. Add more `<figure class="memory">...</figure>` blocks by copying one existing figure and changing the image path and caption.
5. The **Add photos** button is a temporary preview feature. For a permanent hosted website, use the steps above; selected files are not uploaded to a server.

## Edit the design
- `style.css` controls all colours, fonts, spacing, responsive layout and animation styling.
- `script.js` controls the birthday countdown, temporary photo preview and candle interactions.
- The cake and candles currently use emoji, so there are no extra image assets required.

## Suggested Antigravity workflow
1. Open Antigravity and choose **Open Folder**; select this extracted project folder.
2. Ask its agent to inspect `index.html`, `style.css` and `script.js` before making changes.
3. Make one request at a time (e.g. replace the letter, add photos, adjust colours).
4. Preview `index.html` in a browser and test on both desktop and mobile.
5. Before sharing, check every photo path, spelling, countdown date and message.

### Prompt to paste into Antigravity
"Please inspect this complete birthday website project before editing. Keep its existing pastel, elegant, friendship-focused design and responsive layout. I will provide my own photos and personal message. Help me replace the four gallery images using local files in assets/memories, update the letter text exactly as I provide it, and preserve all existing interactions (countdown, candle buttons and navigation). Do not invent photos, personal memories or message details. After changes, check for broken image paths, JavaScript errors, mobile layout issues and confirm how I can preview the site locally. Do not add paid services or require a backend."

## Before sharing the website
- Replace the sample letter with your own words.
- Add real photos and verify they display.
- Test the countdown and candle buttons.
- If publishing online, upload the entire folder (including `style.css`, `script.js`, and `assets/`) to a static hosting service. Do not share only `index.html`.
- This is a local static website; it does not collect or upload photos.


## Secret passcode
The welcome screen asks for the four-digit code **2004** before showing the birthday website. To change it, open `script.js` and edit `SECRET_PASSCODE` near the top. This is a fun front-end gate only: because the code is stored in browser JavaScript, it is not secure access control for private information.

## Colour theme
The site now uses a lavender, periwinkle and midnight-blue palette instead of pink. Change the colours in `style.css` if you want another palette.


## Updated opening and presentation flow
- Before 29 December 2026, the shared link opens on a full-screen countdown.
- At 12:00 AM IST on 29 December 2026, the countdown is replaced by the passcode screen.
- The passcode is `2004`. If the entry is wrong, the hint says: “It is your birth year”.
- After the correct passcode, the website opens as a slide presentation. Use Back / Next, the top navigation, or keyboard arrow keys. It no longer uses normal page scrolling.
- The countdown unlock time is configured in `script.js` as `2026-12-29T00:00:00+05:30`.
