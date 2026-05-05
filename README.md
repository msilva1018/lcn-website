# LCN Consulting — Website

Marketing website for LCN Consulting, a strategic intelligence and analytics firm serving the pharmaceutical and biotech industries.

## Pages

- `index.html` — Home
- `about.html` — About
- `services.html` — Services
- `why-lcn.html` — Why LCN
- `insights.html` — Insights
- `contact.html` — Contact

## Shared assets

- `styles.css` — Brand styles, scroll-reveal animations, decorative patterns
- `script.js` — Mobile menu, scroll reveals, smooth scroll, FAQ accordion
- `images/logo.png` — LCN Consulting logo

## Stack

Static HTML. No build step.

- **Tailwind CSS** via CDN (`tailwindcss-browser@4.1.13`)
- **Raleway** font via Google Fonts
- Vanilla JavaScript — no framework, no dependencies

## Local preview

Open `index.html` directly in a browser, or run a simple local server:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Then visit `http://localhost:8000`.

## Deployment

Designed for **GitHub Pages**. See deployment instructions for steps. The `.nojekyll` file ensures GitHub Pages serves all files as-is without Jekyll processing.

## Forms

The contact form and newsletter signup are placeholders. Wire them to a form handler service such as:

- [Formspree](https://formspree.io)
- [Netlify Forms](https://www.netlify.com/products/forms/) (if hosting on Netlify)
- [Getform](https://getform.io)
- [Basin](https://usebasin.com)

Replace the `onsubmit` handler in `contact.html` and the form action in `insights.html` with the endpoint from your chosen service.

## Brand

| Token | Value |
|---|---|
| Primary | `#014083` |
| Secondary | `#617EB5` |
| Light accent | `#9AAFD4` |
| Slate | `#2d3a4f` |
| Font | Raleway |

## Contact

Boston, Massachusetts · info@lcnconsult.com
