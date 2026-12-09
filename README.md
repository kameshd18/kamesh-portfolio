# Kamesh D — AI & ML Engineer Portfolio

An interactive, multi-page developer portfolio for **Kamesh D** (AI & ML Engineer, Data Analyst, and Full-Stack Developer), built with React, Vite, Tailwind CSS v4, Framer Motion, and Three.js.

---

## Features

- **Interactive Particle Network & 3D Hero:** Fullscreen HTML5 `<canvas>` particle mesh with cursor repulsion alongside a rotating Three.js wireframe icosahedron/octahedron in the hero section and page-themed ambient gradient orbs.
- **Smooth Multi-View Navigation:** Switch between 6 views using the top glassmorphic header, mobile navigation drawer, bottom pill dock, `ArrowLeft` / `ArrowRight` keyboard shortcuts, or horizontal touch swipes.
- **6 Portfolio Sections:**
  1. **Overview:** Profile summary, contact strip, quick stats, education history, internship experience, certifications, and key achievements.
  2. **Projects:** Featured engineering projects with metrics, tech stacks, direct GitHub repository links, and an inline link editor:
     - *Accessible E-Commerce Platform for Visually Impaired* (Voice commands, NLP, Django, TensorFlow/PyTorch)
     - *TooProductive – All-in-One Productivity Platform* (18+ modules, React, TypeScript, Node.js, Prisma, PostgreSQL)
     - *AI-Powered Virtual Mouse Using Hand Gesture Recognition* (Python, OpenCV, MediaPipe, PyAutoGUI)
     - *Optimizing Fetal Health Prediction Using CNN with Dropout* (TensorFlow CNN, FastAPI, MERN portal)
  3. **Skills:** Categorized skill cards with animated proficiency bars across AI/ML, Programming & Databases, Cloud/RPA/Dev Tools, and Finance/Analytics.
  4. **Resume & Deployment:** One-click download of `public/Kamesh D_Resume.pdf`, browser-persisted custom PDF upload & live `<iframe>` preview (`localStorage`), inline resume view, and a standalone `index.html` exporter for static hosting.
  5. **Profiles:** Links to GitHub, LeetCode, SkillRack, and LinkedIn.
  6. **Contact:** Copy-to-clipboard email, LinkedIn/GitHub cards, and a validated contact form UI.

---

## Tech Stack

- **Frontend:** React 18 (`^18.3.1`), Vite 6 (`^6.0.3`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), Google Sans typography
- **Animations & 3D:** Framer Motion (`^11.15.0`), Three.js (`^0.170.0`)
- **Icons:** Lucide React (`^0.468.0`)

---

## Project Structure

```text
kamesh-portfolio/
├── public/
│   └── Kamesh D_Resume.pdf   # Default downloadable resume PDF
├── src/
│   ├── App.jsx               # Portfolio data, 3D/canvas visuals, 6 pages, and app shell
│   ├── index.css             # Tailwind CSS v4 import and base styles
│   └── main.jsx              # React entry point
├── index.html                # HTML template and Google Sans font import
├── package.json              # Scripts and dependencies
└── vite.config.js            # Vite + React + Tailwind v4 configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended) and **npm**

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (typically `http://localhost:5173`).

3. **Build for production:**
   ```bash
   npm run build
   ```
   Outputs the production bundle to `dist/`.

4. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

---

## Customization & Hosting

- **Profile, Projects & Skills:** Update the `PROFILE`, `PROJECTS`, `SKILL_CATEGORIES`, `CODING_PROFILES`, and `SOCIAL_LINKS` constants in `src/App.jsx`.
- **Resume PDF:** Replace `public/Kamesh D_Resume.pdf` with your latest resume (keeping the same filename or updating the reference in `ResumePage` inside `src/App.jsx`).
- **Hosting:** Push this repository to GitHub and import it into **Vercel** or **Netlify** (build command: `npm run build`, output directory: `dist`), or upload the `dist/` folder directly to Netlify Drop / GitHub Pages.
