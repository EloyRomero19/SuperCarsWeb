<div align="center">

<img src="docs/screenshots/home.png" alt="SuperCars home page" width="760">

# 🚗 SuperCars

**A showcase of hypercars and supercars: models, specs and motorsport news, built with Angular 19.**

<sub>The website is in Spanish; page texts are quoted as they appear, with a translation.</sub>

[![Try it live](https://img.shields.io/badge/Try_it_live-super--cars--web.vercel.app-8a00ff?style=for-the-badge&logo=vercel&logoColor=white)](https://super-cars-web.vercel.app)

![Angular 19](https://img.shields.io/badge/Angular-19-DD0031?logo=angular&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white) ![Bootstrap 5](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white) ![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?logo=reactivex&logoColor=white) ![Prerendered](https://img.shields.io/badge/Prerendered-12_routes-ff007f) ![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

[Screenshots](#screenshots) · [Features](#features) · [Under the hood](#under-the-hood) · [Tech stack](#tech-stack) · [Run it locally](#run-it-locally) · [Deployment](#deployment)

</div>

---

SuperCars is a dark-themed, responsive website for supercar fans. Spin a 3D gallery of iconic cars,
flip a car's card to see its specs, read the latest motorsport and supercar news, and get in touch through a
validated contact form.

Every page is **prerendered to static HTML at build time**, so it loads quickly, works well with search
engines and is served straight from Vercel's CDN with no server behind it.

> 🎓 Developed as part of the Higher Vocational Training in Web Application Development (DAW).

## Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/modelos.png" width="260" alt="Supercars catalogue"><br><sub><b>Supercars catalogue</b></sub></td>
    <td align="center"><img src="docs/screenshots/noticias.png" width="260" alt="News section"><br><sub><b>News</b></sub></td>
    <td align="center"><img src="docs/screenshots/contacto.png" width="260" alt="Contact form"><br><sub><b>Contact</b></sub></td>
  </tr>
</table>

## Features

| Page | What it does |
|---|---|
| 🏠 **Home** (`/`) | Full-screen video hero and a **3D rotating carousel** of supercars that you can spin with the arrows or by dragging it with the mouse or your finger. |
| 🚗 **Models** (`/modelos`) | Catalogue of 6 hypercars (Lamborghini Aventador SVJ, Koenigsegg Agera, McLaren 720S, Bugatti Chiron, Pagani Huayra, Ferrari F8 Tributo). Each card **flips in 3D** to show engine, power, top speed, 0–100 km/h, torque, drivetrain and weight. |
| 📰 **News** (`/noticias`) | A front-page story («Portada») that opens in a modal, plus a grid of the latest supercar and track-day news with images and videos. |
| 📄 **News detail** (`/noticias/:id`) | A full page for every article, with its own URL that you can share. |
| ℹ️ **About us** (`/about`) | The project's story and the «Selección Prestige» (*prestige selection*) gallery, with smooth scrolling to it. |
| 📞 **Contact** (`/contacto`) | Reactive form with validation (required fields, email format, privacy consent) over a background video. |
| ❌ **404** | A custom page for any URL that doesn't exist. |

Also: a shared navbar that highlights the current section, a common footer, scroll-to-top on every
navigation and a layout that adapts from phones to wide screens.

## Under the hood

- **Static prerendering (SSG).** The project uses Angular SSR with `RenderMode.Prerender`: at build
  time every route, including each news article, is rendered to its own HTML file (12 pages in total).
  The article URLs are generated from the data itself with `getPrerenderParams`, so a new article in the
  JSON gets its own page automatically.
- **Content as data.** Cars, news and the prestige gallery live in JSON files under `public/`, loaded
  through Angular services (`CochesService`, `NoticiasService`) with `HttpClient` + RxJS. Adding a car or
  an article only means editing a JSON file, without changing any code.
- **Typed data.** TypeScript interfaces (`Supercoche`, `Noticia`) describe each data file, and the
  project compiles in `strict` mode with strict template checking.
- **SSR-safe browser code.** Anything that touches `window`, `document` or `<video>` (autoplay, scrolling,
  carousel dragging) only runs in the browser (`isPlatformBrowser`), so prerendering never breaks.
- **Standalone components.** No `NgModule`s: every page and component is standalone and declares its own
  imports.
- **Pointer events for the carousel.** A single implementation for mouse, touch and pen, with pointer
  capture so the drag keeps working even if the cursor leaves the carousel.

## Tech stack

| Layer | Technologies |
|---|---|
| **Framework** | Angular 19 (standalone components, Router, Reactive Forms, HttpClient) |
| **Language** | TypeScript 5.7 (`strict`) · HTML5 · CSS3 |
| **Styling** | Bootstrap 5.3 · custom CSS (pink-purple gradients, 3D transforms, animations) |
| **Rendering** | Angular SSR (`@angular/ssr`) with build-time prerendering · Express for the optional Node server |
| **Data** | JSON files served as static assets · RxJS |
| **Hosting** | Vercel (static output + CDN) |
| **Testing** | Jasmine + Karma |

<details>
<summary><b>Project structure</b></summary>

```text
SuperCarsWeb/
├── docs/screenshots/          README screenshots
└── web-coches/                The Angular application
    ├── public/
    │   ├── data/modelos.json            the supercar catalogue
    │   └── assets/
    │       ├── data/noticias.json       news (featured story + articles)
    │       ├── data/seleccion-prestige.json
    │       ├── imagenes/                car photos and logos
    │       └── videos/                  background videos
    ├── src/
    │   ├── app/
    │   │   ├── componentes/   navbar, footer, sobre-nosotros (about), not-found (404)
    │   │   ├── paginas/       home, modelos, noticias, noticia-detalle, contacto
    │   │   ├── servicios/     data services (cars, news)
    │   │   ├── interfaces/    Supercoche, Noticia
    │   │   ├── app.routes.ts          client routes
    │   │   └── app.routes.server.ts   prerendering config
    │   ├── server.ts          Express server (optional SSR)
    │   └── styles.css         global styles
    ├── angular.json
    └── vercel.json            Vercel build and routing config
```

</details>

## Run it locally

You need **Node.js 18.19+** (20 or newer recommended).

```bash
git clone https://github.com/EloyRomero19/SuperCarsWeb.git
cd SuperCarsWeb/web-coches
npm install
npm start                # dev server at http://localhost:4200
```

Other commands:

```bash
npm run build                  # production build + prerendering → dist/web-coches
npm run serve:ssr:web-coches   # serve the build with the Node/Express server at http://localhost:4000
npm test                       # unit tests (Karma + Jasmine)
```

## Deployment

The live version runs on **Vercel** as a static site: <https://super-cars-web.vercel.app>

<details>
<summary><b>How it's set up</b></summary>

- **Root Directory**: `web-coches` (the Angular app lives in a subfolder of the repository).
- `web-coches/vercel.json` sets the build command (`npm run build`) and the output folder
  (`dist/web-coches/browser`), which contains the prerendered pages and the assets.
- Any URL that doesn't match a prerendered page is rewritten to `index.csr.html`, so Angular boots in the
  browser and shows the custom 404 page.
- Every push to `main` triggers a new deployment automatically.

</details>

---

<div align="center">

**Eloy Romero** · Junior Software Developer · [GitHub](https://github.com/EloyRomero19)

<sub>Built with Angular, TypeScript and Bootstrap</sub>

</div>
