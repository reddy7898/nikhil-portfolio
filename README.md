# Nikhil Duluri — Portfolio

Personal portfolio website of **Nikhil Duluri**, Full Stack Developer (PHP · Laravel · Symfony · React · TypeScript · GCP · AWS).

**Live site:** https://reddy7898.github.io/nikhil-portfolio/

## Features

- Fully responsive layout (mobile, tablet, desktop) with a collapsible mobile menu
- Sections: Home, About, Skills, Experience & Education timeline, Projects, Contact
- Animated typewriter role headline
- Navbar highlights the section you're viewing
- Optimised WebP images, SEO and Open Graph meta tags, and a favicon
- Accessible markup (semantic sections, labelled buttons, reduced-motion support)
- All content in a single data file, so updating the site needs no component changes

## Tech Stack

| Area      | Tools                                  |
| --------- | -------------------------------------- |
| Framework | React 19                               |
| Build     | Vite 8                                 |
| Styling   | Tailwind CSS 4 (via `@tailwindcss/vite`) |
| Icons     | react-icons                            |
| Linting   | ESLint 10 (flat config)                |
| Hosting   | GitHub Pages (`gh-pages`)              |

## Getting Started

**Requirements:** Node.js 20.19+ or 22.12+

```bash
git clone https://github.com/reddy7898/nikhil-portfolio.git
cd nikhil-portfolio
npm install
npm run dev
```

Then open http://localhost:5173/nikhil-portfolio/

## Scripts

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload          |
| `npm run build`   | Build for production into `dist/`             |
| `npm run preview` | Preview the production build locally          |
| `npm run lint`    | Run ESLint                                    |
| `npm run deploy`  | Build and publish `dist/` to GitHub Pages     |

## Updating Content

Edit **[`src/data/portfolio.js`](src/data/portfolio.js)**. It holds:

- `profile`: name, rotating roles, summary, email and social links
- `CAREER_START_YEAR`: used to calculate the "years of experience" shown on the home page
- `aboutItems`, `experience`, `education`, `projects`: section content (each project card shows a green badge with its initials)

Skills and their icons are in [`src/Components/Skills/Skills.jsx`](src/Components/Skills/Skills.jsx).
Put images in `src/assets/`. Prefer `.webp` and keep them under about 200 KB.

## Project Structure

```
├── index.html              # HTML shell, meta tags, fonts
├── public/                 # favicon & static files (copied as-is)
├── src/
│   ├── assets/             # images
│   ├── Components/         # Navbar, Home, About, Skills, Experience, Projects, Footer
│   ├── data/portfolio.js   # ✏️ all site content
│   ├── hooks/              # useTypewriter
│   ├── App.jsx
│   ├── index.css           # Tailwind import + theme
│   └── main.jsx
├── eslint.config.js
└── vite.config.js          # `base` must match the repo name
```

## Deployment (GitHub Pages)

```bash
npm run deploy
```

This builds the site and pushes `dist/` to the `gh-pages` branch. In the repository, set **Settings → Pages → Source** to the `gh-pages` branch.

> If you rename the repository, update `base` in `vite.config.js` and `homepage` in `package.json` to match.

## Contact

- Email: [nikhilduluri@gmail.com](mailto:nikhilduluri@gmail.com)
- LinkedIn: [linkedin.com/in/nikhil-duluri](https://linkedin.com/in/nikhil-duluri)
- GitHub: [github.com/reddy7898](https://github.com/reddy7898)
