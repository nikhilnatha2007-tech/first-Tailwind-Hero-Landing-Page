# Project – Hero Landing Page

A simple hero landing page for a made-up workspace tool called **Project**. I made it to practise Tailwind CSS positioning (`sticky`, `relative`, `absolute`, `fixed`).

## What the page has

- **Sticky navbar** with the logo "✦ Project" on the left, the links (Product, Solutions, Resources, Pricing, Log in) and a "Get AI free" button on the right
- **Hero section** with a light orange to white gradient, a centered headline and a short paragraph
- **Two CTA buttons**: "Get AI free →" and "Request a demo", placed side by side
- **Dashboard image** centered in the middle of the page
- **Three floating cards** around the image: Tasks, Project Status and Team Activity
- **Chat button** (💬) fixed at the bottom-right corner that opens a small popup

## Project files

```
index.html   -> page structure + Tailwind classes
style.css    -> small extra styles (smooth scrolling)
script.js    -> chat popup open/close
README.md    -> this file
```

## How to run

1. Keep all the files in one folder.
2. Double-click `index.html` to open it in a browser.
3. Stay online, because Tailwind (CDN) and the images load from the internet.

## How the positioning works

- The navbar uses `sticky top-0 z-50`, so it stays at the top while scrolling.
- The CTA buttons sit inside a `relative` box, and each button is `absolute` (one on the left, one on the right).
- The dashboard image and the cards are inside a `relative` container. The image is `absolute` and centered with `left-1/2 -translate-x-1/2`. The cards are `absolute` with `z-20` and `shadow-lg`, so they float above the image.
- The chat button uses `fixed bottom-6 right-6 z-50`.

## Built with

- HTML
- Tailwind CSS (CDN)
- JavaScript (vanilla)

## Notes

- The task asks for Tailwind without custom CSS. If your teacher is strict about this, remove the `<link rel="stylesheet" href="style.css" />` line from `index.html`.
- The images come from Unsplash and pravatar. For offline use, replace them with your own images.

## Possible improvements

- Add a mobile menu for the nav links
- Make the chat popup send real messages
- Use my own images