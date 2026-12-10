# Julia Pieniak - Portfolio

Personal portfolio built with **Next.js 15**, **TypeScript** and **Tailwind CSS v4**, deployed on **Vercel**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

All text (profile, projects, experience, skills, education) lives in [`lib/data.ts`](lib/data.ts).
Project images are in `public/projects/`.

- **Add a CV download button:** put `cv.pdf` in `public/` and set `cv: "/cv.pdf"` in `lib/data.ts`.
- **Add a project:** append an object to the `projects` array.

## Deploy

Push to GitHub and import the repository in Vercel - every push to `main` redeploys the site.
