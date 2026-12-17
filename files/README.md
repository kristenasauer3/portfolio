# Kristen Sauer portfolio

Built with Astro. Run `npm install`, then `npm run dev`.

## Where things go

| Folder | What goes in it |
| --- | --- |
| `public/` | Files copied as-is to the live site: `CNAME`, `.nojekyll`, and `images/` |
| `public/images/` | Every image the site uses (referenced as `/images/name.jpg`) |
| `src/pages/` | One `.astro` file per page. The file name is the URL. |
| `src/pages/case-studies/[slug].astro` | One template that builds every case study |
| `src/layouts/` | `BaseLayout.astro`: the shared page shell and global design tokens |
| `src/components/` | Reusable pieces: nav, footer, logo, theme toggle |
| `src/data/` | `projects.json`: the single source for every project |
| `.github/workflows/` | The deploy script (publishes to GitHub Pages on push to `main`) |

Do not commit `dist/` or built `.html` files. The deploy script builds them.
