# Abhinav Jha — Portfolio

A responsive personal portfolio built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and React Router. Public GitHub repositories are fetched from GitHub’s REST API without a token and cached in the visitor’s browser for 10 minutes.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it locally with `npm run preview`.

## Personalize

Edit [`src/config.ts`](./src/config.ts) to update the profile, contact details, education, verified skills, milestones, and repository notes. Repository cards, topics, language badges, update dates, stars, forks, and verified repository homepage links come from GitHub. Notes are only used for projects documented in the supplied resume; repositories without a GitHub description are labeled as such.

Replace `public/profile-photo.jpeg` and `public/resume.pdf` to update the hero image and downloadable resume. The resume button checks that the file exists before displaying. The current PDF is the supplied resume; replace it with a role-appropriate version before sharing if needed.

The contact form opens the visitor’s email application and does not send or store form data.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, import the repository. Use the **Vite** framework preset, `npm run build` as the build command, and `dist` as the output directory.
3. Deploy. The included [`vercel.json`](./vercel.json) routes project-detail URLs through the React app.
4. Add a custom domain in **Project Settings → Domains**, then update the `your-domain.example` placeholders in [`public/robots.txt`](./public/robots.txt) and [`public/sitemap.xml`](./public/sitemap.xml) to the live HTTPS domain.
5. Add the sitemap URL to Google Search Console after the domain is live.

No secrets, API tokens, backend service, or visitor authorization are required.
