# Adonay Michale — Portfolio Website

A premium, dark/light portfolio for **Adonay Michale** — Economics Student · AI & FinTech Innovator · Future ESX Broker.

The site is built as a **journey**, not a résumé: an interactive, animated timeline replaces a traditional projects section, and the same visual language (a glowing path of connected nodes) runs through every page.

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Home — hero, about teaser, current learning, journey preview, certificates preview, contact CTA |
| `journey.html` | **My Journey** — the interactive animated timeline (centerpiece) |
| `about.html` | Biography, mission, vision, core values, languages, career roadmap |
| `resume.html` | Education, skills, current learning, academic records (responsive PDF viewer) |
| `certificates.html` | Searchable / filterable certificates with fullscreen + download + verification |
| `gallery.html` | Photos, presentations, events, certificates, videos (lazy-loaded, fullscreen) |
| `contact.html` | Email / LinkedIn / Telegram / WhatsApp + professional contact form |

Shared files: `style.css` (design system) and `script.js` (all interactivity).

## Quick start

Just open `index.html` in a browser. Everything (animations, theming, timeline, lightbox, form) works locally with no build step.

## Adding your content (no code changes needed)

Drop files into the folders below using the **exact filenames** referenced by the pages. Missing files automatically fall back to an elegant placeholder, so nothing breaks.

```
assets/
├── images/
│   ├── portrait.jpg                     ← your hero/profile photo
│   ├── favicon.svg                      ← already created
│   └── placeholder.svg                  ← fallback shown when an image is missing
├── documents/
│   ├── Adonay_Michale_CV.pdf            ← used on Home, Resume (Download CV)
│   └── Matriculation_Examination.pdf    ← used on Resume (Academic Records)
├── journey/
│   ├── foundations.jpg
│   ├── started-university.jpg
│   ├── esx-learning.jpg
│   ├── ai-essentials.jpg
│   └── the-road-ahead.jpg
├── certificates/
│   ├── esx-intro.jpg   (+ optional esx-intro.pdf)
│   ├── python-basics.jpg (+ .pdf)
│   ├── ai-essentials.jpg (+ .pdf)
│   ├── matriculation.jpg (+ .pdf)
│   ├── enrollment.jpg  (+ .pdf)
│   └── data-analysis.jpg (+ .pdf)
└── gallery/
    ├── photo-1.jpg … photo-3.jpg
    ├── presentation-1.jpg, presentation-2.jpg
    ├── event-1.jpg, event-2.jpg
    ├── cert-1.jpg
    ├── highlight.mp4 (+ video-poster.jpg)
    └── (add more freely — the grid flows automatically)
```

To add more journey steps, certificates, or gallery items, copy an existing block in the relevant HTML file and change the image `src`, title, and text.

## Design language

- **Premium dark aesthetic** (default) with a full **light mode** toggle (persisted in `localStorage`).
- **Apple-inspired** UI: generous spacing, smooth `cubic-bezier` motion, system-friendly typography (Playfair Display + Inter + Space Grotesk).
- **Subtle Ancient Sumerian symbolism**: the eight-pointed star of Inanna appears in the favicon, hero portrait, and dividers, paired with lapis-lazuli + gold accents.
- **My Journey** animation: as you scroll, the connecting path draws forward, dots light up one by one, cards slide in, portraits gently zoom on hover, and a soft glow trails the path. On mobile the path rearranges vertically. No dates are shown — emphasis is on growth.
- Honors `prefers-reduced-motion` and keyboard/focus accessibility throughout.

## Connect the contact form to email (optional)

The form is in demo mode (shows a success message). To receive real messages, open `script.js`, find the contact-form handler, and replace the demo `alert` block with a `fetch` to [Formspree](https://formspree.io/) or your backend.

## Deploy

Drag the whole folder into **Netlify**, **Vercel**, or **GitHub Pages** — no build step required. Inline PDF previews render best once served over `http(s)` rather than `file://`.

## Performance & quality targets

- Semantic HTML, lazy-loaded media, and minimal dependencies → fast First Contentful Paint.
- Accessible markup (ARIA labels, focus styles, reduced-motion support).
- Aim for Lighthouse 95+; verify after deploying with real assets.
