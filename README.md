# Portfolio Landing Page

Personal portfolio site for Otemure Avwoghoke George — frontend developer.

Built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Editing your content

All editable content lives in one file: `lib/data.ts`.

- `projects` — your project cards (title, description, stack, links, status)
- `experience` — your work history
- `stack` — the tech stack line shown in the hero terminal block

Update `components/Contact.tsx` with your real email, LinkedIn, GitHub, and a link to your CV PDF (drop the PDF in the `public/` folder as `cv.pdf`).

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

1. Push this repo to GitHub (see steps below).
2. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo.
3. Vercel auto-detects Next.js — click **Deploy**. No config needed.
4. Every push to `main` redeploys automatically.

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio-landing.git
git push -u origin main
```
