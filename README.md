# Kamesh D — AI & ML Engineer Portfolio

An interactive, multi-page developer portfolio for **Kamesh D** (AI & ML Engineer, Data Analyst, and Full-Stack Developer), built with React, Vite, Tailwind CSS v4, Framer Motion, and Three.js.

---

## Features

- **Interactive Particle Network & 3D Hero:** Fullscreen HTML5 `<canvas>` particle mesh with cursor repulsion and page-accent line tinting alongside a lazily loaded rotating Three.js wireframe icosahedron/octahedron in the hero section. Respects `prefers-reduced-motion`.
- **URL Hash Routing & Multi-Input Navigation:** Shareable URL hashes (`#overview`, `#projects`, `#skills`, `#resume`, `#profiles`, `#contact`) synchronized with browser Back/Forward history, a top glassmorphic header, mobile drawer, bottom pill dock, `ArrowLeft` / `ArrowRight` keyboard shortcuts, and horizontal touch swipes.
- **6 Portfolio Sections:**
  1. **Overview:** Profile summary, contact strip, quick stats, education history, internship experience, certifications, and key achievements.
  2. **Projects:** Featured engineering projects with metrics, tech stacks, and direct GitHub repository links:
     - *Accessible E-Commerce Platform for Visually Impaired* (Voice commands, NLP, Django, TensorFlow/PyTorch)
     - *TooProductive – All-in-One Productivity Platform* (18+ modules, React, TypeScript, Node.js, Prisma, PostgreSQL)
     - *AI-Powered Virtual Mouse Using Hand Gesture Recognition* (Python, OpenCV, MediaPipe, PyAutoGUI)
     - *Optimizing Fetal Health Prediction Using CNN with Dropout* (TensorFlow CNN, FastAPI, MERN portal)
     - *Diabetes Health Prediction and Analysis* (Python, Scikit-Learn, Random Forest, XGBoost, EDA)
  3. **Skills:** Categorized skill cards with animated proficiency bars across AI/ML, Programming & Databases, Cloud/RPA/Dev Tools, and Finance/Analytics.
  4. **Resume:** Single-source-of-truth resume view synced with `PROFILE` and `PROJECTS`, interactive toggle between Formatted View and embedded PDF Preview, plus one-click download of `public/Kamesh D_Resume.pdf`.
  5. **Profiles:** Links to GitHub, LeetCode, SkillRack, and LinkedIn.
  6. **Contact:** Copy-to-clipboard email, LinkedIn/GitHub cards, and a validated contact form wired to **Netlify Forms** (`public/__forms.html`) on production, with optional Web3Forms (`VITE_WEB3FORMS_KEY`) and local `mailto:` fallback.

---

## Tech Stack

- **Frontend:** React 18 (`^18.3.1`), Vite 6 (`^6.0.3`) with code-split vendor chunks and lazy-loaded pages
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), Google Sans typography + monospace badges
- **Animations & 3D:** Framer Motion (`^11.15.0`), Three.js (`^0.170.0`)
- **Icons:** Lucide React (`^0.468.0`)

---

## Project Structure

```text
kamesh-portfolio/
├── public/
│   ├── __forms.html                  # Netlify Forms static detection skeleton
│   ├── favicon.svg                     # Custom KD SVG favicon
│   └── Kamesh D_Resume.pdf             # Downloadable PDF resume
├── src/
│   ├── components/
│   │   ├── BottomDock.jsx              # Floating bottom section switcher
│   │   ├── Navbar.jsx                  # Responsive top navigation bar & mobile drawer
│   │   ├── ParticleNetworkBackground.jsx
│   │   └── SubtleHero3D.jsx            # Lazy-loaded Three.js wireframe accent
│   ├── data/
│   │   └── portfolioData.js            # Profile, projects, skills, profiles, and routes
│   ├── pages/
│   │   ├── CodingProfilesPage.jsx
│   │   ├── ContactSocialsPage.jsx
│   │   ├── OverviewPage.jsx
│   │   ├── ProjectsPage.jsx
│   │   ├── ResumePage.jsx
│   │   └── SkillsPage.jsx
│   ├── App.jsx                         # App shell, hash routing, and MotionConfig
│   ├── index.css                       # Tailwind CSS v4 import and base styles
│   └── main.jsx                        # React entry point
├── .env.example                        # Optional VITE_WEB3FORMS_KEY config
├── index.html                          # SEO/Open Graph meta tags and font import
├── package.json                        # Scripts and dependencies
└── vite.config.js                      # Vite + React + Tailwind v4 + manualChunks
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

2. **(Optional) Enable direct in-page contact form submissions:**
   Copy `.env.example` to `.env` and set your [Web3Forms](https://web3forms.com) access key:
   ```env
   VITE_WEB3FORMS_KEY=your_access_key_here
   ```
   Without this key, the contact form automatically opens the visitor's default email app with a pre-filled draft.

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (typically `http://localhost:5173`).

4. **Build for production:**
   ```bash
   npm run build
   ```
   Outputs the code-split production bundle to `dist/`.

5. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

---

## Customization & Hosting

- **Profile, Projects & Skills:** Edit `src/data/portfolioData.js`.
- **Resume PDF:** Replace `public/Kamesh D_Resume.pdf` with your latest resume.
- **Hosting:** Push this repository to GitHub and import it into **Vercel** or **Netlify** (build command: `npm run build`, output directory: `dist`).
