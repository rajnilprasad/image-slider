# Modern Circular Image Slider

A lightweight image slider that lets users upload images, view them in a circular hero frame, and switch via circular thumbnails. Built with plain HTML, CSS, and JavaScript—no build tools required.

## Features
- Upload multiple images from your device (local only; nothing is uploaded to a server)
- Circular main display with smooth slide transitions
- Circular thumbnails to select any image quickly
- Responsive layout with modern styling

## Project Structure
- `index.html` — markup and asset links
- `style.css` — layout, theming, and circular framing
- `script.js` — upload handling, slider state, and interactions

## Run Locally
1) Clone or download this folder.  
2) Open `index.html` directly in your browser, or serve the folder:
   - Python: `python -m http.server 3000`
   - Node (npx): `npx serve .`

## Deploy to Vercel
You need the Vercel CLI installed and logged in.
1) Install: `npm i -g vercel`
2) Login: `vercel login`
3) From the project root, deploy a preview: `vercel`
4) Promote to production: `vercel --prod`

Notes: This is a static site, so the default settings work. If prompted, select `index.html` as the entry.

## Push to GitHub
1) Initialize (if needed): `git init`
2) Add files: `git add .`
3) Commit: `git commit -m "Add circular image slider"`
4) Create a repo on GitHub, then set the remote:
   - `git remote add origin https://github.com/<your-username>/<repo>.git`
5) Push: `git push -u origin main`

## Customization Tips
- Adjust the main circle size in `style.css` via `.frame` width/ratio.
- Tweak colors using the CSS variables at the top of `style.css`.
- Change transition timing in `.track` (`transition` property).

