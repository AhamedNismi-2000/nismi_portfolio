# Ahamed Nismi | Data Analyst Portfolio

A fast, single-page portfolio for a data analyst, built with React and plain CSS. It shows my experience, projects, skills, SQL practice and certifications, with a dark glass-style design and quick, iPhone-style animations.

**Live site:** _add your deployed link here_

## Highlights

- Dark theme with a glass look, designed for speed (no heavy blur or glow effects)
- Short, smooth animations that only use transform and opacity
- Home page sections: Experience, Projects, Skills, Achievement (LeetCode SQL), Certifications, Contact
- A page for each project with a slideshow of screenshots, GIFs and short videos
- Click any image to open it larger; videos have playback controls
- Project filter (All, Data, Web App, Research)
- Fully responsive, with a mobile menu
- Floating WhatsApp button, downloadable resume, and links to GitHub and LinkedIn
- Respects the "reduce motion" setting on the visitor's device

## Tech stack

- React (hooks only, no UI library)
- Vite
- Plain CSS (`styles.css`)
- Hash-based routing (`#/project/<slug>`), so it works on any static host

## Project structure

```
.
├── public/
│   ├── screenshots/              # project images, GIFs and videos
│   ├── nismi.jpg                 # profile photo
│   └── Ahamed_Nismi_Resume.pdf   # downloadable resume
└── src/
    ├── App.jsx                   # layout, sections, navigation, project pages
    ├── Gallery.jsx               # slideshow and lightbox (images, GIFs, videos)
    ├── data.js                   # ALL content lives here
    └── styles.css                # theme, layout and animations
```

> Your folder layout may differ slightly. The important part is that `App.jsx`, `Gallery.jsx`, `data.js` and `styles.css` sit together, and `public/` holds the media files.

## Getting started

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# build for production
npm run build

# preview the production build (use this to judge real speed)
npm run preview
```

## Updating the content

Almost everything is edited in **`data.js`**. You rarely need to touch the other files.

| What | Where in `data.js` |
| --- | --- |
| Name, headline, intro, contact links, resume | `profile` |
| Degree and university | `education` |
| Work experience | `experience` |
| Projects | `all` (the list) and `order` (display order) |
| Skills | `skills` |
| Certifications | `certifications` |
| LeetCode SQL count and topics | `practice` |

### Add a project

Add a new object to the `all` list in `data.js`, then add its `slug` to the `order` list:

```js
{
  slug: "my-new-project",
  title: "My New Project",
  tag: "Data",              // "Data", "Web App" or "Research"
  status: "completed",      // "completed" or "progress"
  summary: "One or two lines shown on the card.",
  description: "A longer description shown on the project page.",
  highlights: ["What I did", "Key result"],
  stack: ["Python", "PostgreSQL", "Power BI"],
  links: [{ label: "GitHub repository", href: "https://github.com/..." }],
  metric: { value: "95%", label: "accuracy" },
  screenshots: ["my-new-project", "my-new-project-demo"],
}
```

New slugs use a default illustration on the card. To give a project its own artwork, add a case for its slug in the `Art` component in `App.jsx`.

### Mark a project as completed or in progress

Change `status` on that project to `"completed"` or `"progress"`.

## Adding screenshots, GIFs and videos

1. Save the file in `public/screenshots/`. Use lowercase names with dashes and no spaces, for example `contoso-walkthrough.gif`.
2. Add the name **without the extension** to that project's `screenshots` list in `data.js`:

   ```js
   screenshots: ["contoso", "contoso-walkthrough"],
   ```

3. Save and refresh. The item appears in the project's slideshow, in the order listed.

Supported formats: `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.mp4`, `.webm`.

Tips:

- Every project has a placeholder named `<name>-demo.gif`. Saving your GIF over that file means no edit to `data.js` is needed.
- Images and GIFs are tried before videos, so a video must have a different name from any existing GIF or image.
- Keep each GIF under about 3 to 5 MB and each video under about 10 MB (H.264 `.mp4`, no sound).
- Resize the profile photo to about 800px wide and under 200 KB.
- If a name in `screenshots` has no matching file, it is skipped.

## Performance notes

This site is built to feel instant:

- Content is visible immediately, with no long entrance delays
- Animations use only transform and opacity
- No live background blur on cards, and no mouse-follow glow
- Media files are checked in parallel when a project page opens

If something feels slow, compress the media files first, and test with `npm run build && npm run preview` instead of the dev server.

## Deployment

The build output in `dist/` is a static site, so it can be hosted on Netlify, Vercel, GitHub Pages or any static host.

For GitHub Pages under a sub-path, set `base` in `vite.config.js` to `"/your-repo-name/"`. Media paths use `import.meta.env.BASE_URL`, so they follow that setting automatically.

## Contact

- Email: mnanismi2000@gmail.com
- LinkedIn: https://www.linkedin.com/in/ahamednismi312
- GitHub: https://github.com/AhamedNismi-2000
- WhatsApp: +94 750406250
