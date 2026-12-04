# Portfolio (React + Vite)

## Run locally
    npm install
    npm run dev

## Edit content
Everything lives in `src/data.js`.

## Add screenshots
1. Put images in `public/screenshots/` (e.g. `contoso-1.png`).
2. In `src/data.js`, add to that project:
   `screenshots: [{ src: "/screenshots/contoso-1.png", caption: "Main dashboard" }]`

## Deploy on Vercel (free)
1. Push this folder to a GitHub repository.
2. Go to vercel.com, sign in with GitHub, click Add New, then Project, and import the repo.
3. Vercel detects Vite automatically. Click Deploy.
Every later `git push` redeploys automatically.
