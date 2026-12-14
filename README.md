# Yousef Hamdy — Portfolio

Personal portfolio site for **Yousef Hamdy Yassien**, a Communication & Electronics Engineering student focused on machine learning, data engineering, and industrial automation.

Built with React 19, Vite 8, and Tailwind CSS 4. Fully static — no backend or environment variables required.

## Tech stack

| Area      | Tools                                  |
| --------- | -------------------------------------- |
| Framework | React 19 + Vite 8                      |
| Styling   | Tailwind CSS 4 (`@tailwindcss/vite`)   |
| Icons     | `lucide-react`, `react-icons`          |
| Linting   | Oxlint                                 |

## Getting started

Requires **Node.js 20.19+** (`.nvmrc` pins Node 22).

```bash
npm install
npm run dev      # start dev server at http://localhost:5173
```

## Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the Vite dev server          |
| `npm run build`   | Build the production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run Oxlint                         |

## Project structure

```
public/
  logos/                 # YH logo assets (SVG used by the UI)
  robots.txt
src/
  assets/                # CV (PDF) and portrait image
  components/
    home/                # Hero, Skills, Projects, Experience, ContactUs
    layout/              # Navbar, Footer
  pages/Home.jsx         # Single-page layout + scroll reveal logic
  index.css              # Tailwind entry + theme styles
index.html               # Meta tags, fonts, favicon
vercel.json              # Vercel build, headers, SPA rewrite
```

## Deployment

### Vercel (recommended)

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repo.
3. Vercel detects Vite automatically. `vercel.json` already sets:
   - build command: `npm run build`
   - output directory: `dist`
   - install command: `npm ci`
4. Click **Deploy**. No environment variables are needed.

The site is a single page with in-page anchors, and `vercel.json` includes an SPA fallback rewrite so direct links never 404.

### GitHub

The repository ships with a CI workflow (`.github/workflows/ci.yml`) that runs lint and build on every push and pull request to `main`.

## Notes

- **CV:** replace `src/assets/Yousef-Hamdy-CV.pdf` to update the download link.
- **Portrait:** replace `src/assets/Youssef.jpeg` to update the hero image.
- **Contact:** the form opens a prefilled WhatsApp chat — the number lives in `src/components/home/ContactUs.jsx`.
- **Fonts:** loaded from Google Fonts in `index.html`.

---

## عربي — خطوات الرفع السريعة

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

بعد الرفع على GitHub، افتح [vercel.com](https://vercel.com) واختر **Add New → Project** ثم استورد المستودع واضغط **Deploy** — الإعدادات موجودة بالفعل في `vercel.json` ولا تحتاج أي متغيرات بيئة.
