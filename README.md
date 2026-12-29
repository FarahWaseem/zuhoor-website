# Zuhoor

A responsive Arabic website for Zuhoor, a marketing company. Built with plain HTML, CSS and JavaScript, with no framework or build step.

**[View the live site](https://farahwaseem.github.io/zuhoor-website/)**

| Desktop | Mobile |
| --- | --- |
| <img src="assets/images/preview-desktop.webp" width="560" alt="Home page on desktop: headline beside the company's ad designs"> | <img src="assets/images/preview-mobile.webp" width="170" alt="Home page on mobile"> |

## Features

- Right-to-left layout that adapts from 320px phones to wide screens
- Portfolio gallery with a lightbox, usable by mouse, touch and keyboard
- Client reviews slider that respects right-to-left scrolling
- Contact form that checks its fields, then opens WhatsApp with the message ready to send
- Navigation that highlights the section on screen, with a mobile menu
- WebP images in two sizes and self-hosted fonts, so the page needs no other servers
- Keyboard focus styles, labels for screen readers and reduced motion support

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Page content |
| `css/variables.css` | Fonts, brand colors, type sizes and spacing |
| `css/main.css` | Layout of each section |
| `css/components.css` | Buttons, form and lightbox |
| `css/responsive.css` | Tablet and mobile |
| `js/main.js` | Menu, gallery, reviews slider and contact form |

## Run it

Open the folder with the Live Server extension in VS Code, or run `python -m http.server` and visit <http://localhost:8000>.

To change the WhatsApp number, edit `WHATSAPP_NUMBER` in `js/main.js` and the `wa.me` links in `index.html`.

## Credits

Designed and developed by [Farah Waseem Skaik](https://github.com/FarahWaseem). Icons: [Lucide](https://lucide.dev) and [Font Awesome](https://fontawesome.com). Fonts: Alexandria and Almarai.
