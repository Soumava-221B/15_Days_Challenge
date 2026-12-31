# Portfolio

The source for [soumavadas.dev](https://soumavadas.dev), a single page built with Next.js, TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). Use `npm run lint` and `npm run build` before publishing.

## Update the content

All text lives in `src/contents`, separate from the layout:

| File | What it holds |
|---|---|
| `profile.ts` | Name, headline, facts table, links, page sections |
| `experience.ts` | Jobs |
| `openSource.ts` | Pull requests |
| `skills.ts` | Skill groups |
| `projects.ts` | Personal projects |

Education and the contact text are in `src/app/page.tsx`. The job diagrams are in `src/app/components/diagrams`.

## Add the resume

Put a PDF without a phone number in `public`, then set `resumeHref` in `profile.ts` to its path. The link stays hidden until then.
