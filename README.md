# Dhruv Jha — Portfolio

Personal portfolio of Dhruv Jha: software engineering, product work, geospatial research and immersive experiments.

**Live site:** [dhrxvjhx.github.io](https://dhrxvjhx.github.io)

![Preview of the portfolio](public/og-image.png)

## Stack

- React 19 and Vite
- React Router, with each page loaded on demand
- Framer Motion for the Work page animations
- Lucide icons
- Hand-written CSS (`src/styles/globals.css`) on top of Tailwind's base reset
- Deployed to GitHub Pages with GitHub Actions

The artwork on the cards and project pages is drawn entirely with CSS. There are no illustration images.

Earlier designs are kept on their own branches: the minimal design on `minimal-2026`, and dhruv.os on `master`.

## Running locally

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint      # ESLint
```

## Structure

```
src/
├── app/            Pages: App (routes + homepage), Work, About, ProjectDetail, NotFound
├── components/     Navbar, Footer, BentoHome (homepage tiles), HeroArt (orbital "D"),
│                   ProjectCard (card + CSS artwork), ProjectGallery (pop-up gallery)
├── data/
│   ├── projects.ts All project content and case studies
│   ├── archive.js  Earlier work on the Work page
│   └── site.js     Email, social and résumé links
├── hooks/          useDocumentTitle
└── styles/         globals.css
public/
├── projects/       Gallery images and videos, one folder per project
├── og-image.png    Link-preview image
└── robots.txt
```

## Adding or editing a project

Everything about a project lives in `src/data/projects.ts`. A project needs a `number`, `title`, `category`, `discipline(s)`, `year`, `description`, `tags`, `tone`, artwork `type` and `href` (`/work/<number>`).

Optional fields fill in the project page. Only the blocks a project has are shown:

| Field       | What it adds                                                   |
| ----------- | -------------------------------------------------------------- |
| `summary`   | Longer intro under the title                                   |
| `facts`     | Key facts beside the title                                     |
| `links`     | Buttons for the live site, source code, etc.                   |
| `gallery`   | Images, videos and YouTube/Vimeo embeds after the artwork      |
| `caseStudy` | Sections with paragraphs, points and stats                     |
| `stack`     | Technologies, grouped                                          |
| `note`      | Small print at the end                                         |
| `featured`  | `1`–`3` to show the project on the homepage, in that order     |

Gallery files go in `public/projects/<project>/` and are referenced as `/projects/<project>/<file>`. Prefer `.webp` images around 1600 px wide, and host long videos on YouTube.

The project pages (`/work/1`, `/work/2`, …), the Work filters and `sitemap.xml` all update from this file automatically.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. The build step in `vite.config.js` also:

- writes an `index.html` for every page (`work/`, `about/`, `work/1/` …) with that page's title and description, so each page returns a normal response and can be indexed by search engines
- writes `404.html`, which shows the not-found page for any other address
- writes `sitemap.xml` from the project list

Page titles and descriptions live in `src/data/pages.js` (projects use their `summary`).

The `master` branch holds the previous version of the portfolio and is kept for reference.
