# Baidehi Samantray — Portfolio

Personal portfolio site built from resume content. Easy to update and deploy.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Update content later

Edit **`data/profile.ts`** — all sections (skills, projects, experience, links) live there. No need to touch components unless you change layout.

Add project live/GitHub URLs in `profile.projects[].links`.

Place your resume PDF at **`public/baidehi_samantray_resume.pdf`** (linked from the hero).

## Deploy (Vercel — free)

1. Push this folder to GitHub.
2. Go to [vercel.com](https://vercel.com) → Import project → select the repo.
3. Deploy. Your URL will be something like `baidehi-portfolio.vercel.app`.

Add that URL to your resume under **Portfolio**.

## Build

```bash
npm run build
npm start
```
