# Portfolio

My personal portfolio site, built with plain HTML, CSS and JavaScript (no frameworks).

It includes a playable snake game written in JavaScript on an HTML canvas. It's a browser version of a game I first wrote in Python.

**Live site:** https://fahalo2007-oss.github.io/portfolio

## Features
- Works on phones and desktops, with touch controls for the game
- Light and dark mode that follows your system setting
- Keyboard accessible, with a skip link and visible focus outlines
- No build step: open `index.html` and it runs

## Run it locally
Open `index.html` in your browser. That's it.

## Deploy to GitHub Pages
1. Create a new public repo on GitHub named `portfolio`.
2. In this folder, run:
   ```
   git init
   git add .
   git commit -m "First version of portfolio"
   git branch -M main
   git remote add origin https://github.com/fahalo2007-oss/portfolio.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, then pick `main` and `/ (root)`. Save.
4. After a minute, the site is live at `https://fahalo2007-oss.github.io/portfolio`.

## Files
| File | What it does |
|---|---|
| `index.html` | Page content (look for `EDIT` comments) |
| `style.css` | Layout, colors, light/dark mode |
| `script.js` | The snake game |
| `images/` | Project screenshots |

## What I learned
<!-- EDIT: a few honest bullets, e.g. how you handled the game loop or made it work on phones -->
