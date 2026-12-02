# rafael.do

Personal site of Rafael Belliard. Built with [Astro](https://astro.build) and MDX.

## Commands

| Command           | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `npm install`     | Install dependencies (Node 22).                     |
| `npm run dev`     | Local dev server at `localhost:4321`. Shows drafts. |
| `npm run build`   | Build the static site to `dist/`.                   |
| `npm run preview` | Serve the built site.                               |
| `npm run check`   | Type-check `.astro` and `.ts` files.                |

## Where things are

- `src/data/site.ts`: all homepage, /work and footer copy. Skills (the plates), roles, beliefs, links.
- `src/content/writing/`: essays as `.md` or `.mdx`. Front matter: `title`, `description`, `date`, `tldr` (1 to 5 short points), `draft`.
- `src/pages/now.astro`: the /now page. Update it by hand.
- `src/components/ExplodedView.astro`: the homepage drawing.

## Writing an essay

1. Add `src/content/writing/my-slug.mdx`.
2. Set `draft: true` while you write. Drafts show in `npm run dev` only.
3. Use `##` headings that state the point. They become the "In this essay" list.
4. Set `draft: false` and push. "Writing" appears in the nav once one essay is published.

The sample essay `teams-learn-ai.mdx` is a draft that shows the layout. Delete it when you publish a real one.

## Copy and reading rules

- Site copy follows ASD-STE100 style: short sentences, active voice, one word for one meaning.
- Reading text uses Atkinson Hyperlegible at 18px or more, line height 1.6+, left aligned, bold for emphasis (no italics).
- No motion runs by itself, except one bounded hint on the drawing. It stops after the first interaction and never runs with reduced motion.

## Years of experience

The "N years of shipping software" number comes from `careerStart` in `src/data/site.ts`. The build writes it, and a small inline script updates it in the browser. The deploy workflow also rebuilds every 2 January. GitHub turns off scheduled workflows after 60 days without repository activity, so that run may not happen. The browser script still shows the right number to visitors with JavaScript, and you can run the workflow by hand from the Actions tab.

## Deploy

`.github/workflows/deploy.yml` builds on every push to `develop` and publishes `dist/` to the `master` branch, which GitHub Pages serves at rafael.do.
