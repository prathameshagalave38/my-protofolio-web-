# Prathamesh Agalave — Premium Portfolio Website

A highly responsive, production-ready, feature-complete portfolio website designed for full-stack engineer and computer engineering student Prathamesh Agalave. This codebase features professional animations, immersive theme configuration, internationalization (English & Marathi support), dynamic SEO metadata management, responsive interactive bento grids, and lightweight local search indexing.

---

## 🚀 Project Overview

The portfolio showcases complex engineering projects, a professional history timelines index, interactive certificates display boards, custom-built blog layouts, live GitHub dashboard simulation analytics, and an integrated, lightweight AI Chatbot Assistant capable of talking about Prathamesh's credentials.

- **URL Production Domain:** [https://prathameshagalave.vercel.app](https://prathameshagalave.vercel.app)
- **Primary Tech Stack:** React 19 (Vite), Tailwind CSS v4, Framer Motion (Motion), Lucide React, React Router Dom v7, React Helmet Async.
- **Architectural Philosophy:** Single Page Application (SPA) with lazy-loaded chunk splittings, zero server dependency (full mock persistence engine with simulated localized analytics), semantic accessibility (A-Z keyboard tab navigations, ARIA compliance), and top-tier SEO optimizations.

---

## ✨ Features

1. **Dual Language Internationalization (i18n):** Deep translation maps between **English (EN)** and **Marathi (मराठी)** supporting layout toggles, forms, blogs, and custom UI components.
2. **Dynamic UI/UX & Responsive Flow:** Fully fluid and tested for layout shifts on Mobile, Tablet, Laptop, and ultra-wide Desktop displays.
3. **AI Chatbot Virtual Assistant:** Interactive client-side floating AI bot pre-loaded with comprehensive training vectors to reply instantly regarding Prathamesh's education, stack, projects, and contact avenues.
4. **Interactive Technology Filter Board:** Comprehensive category search filters and tags for fast projects navigation.
5. **Live GitHub Dashboard Integration:** Custom developer analytics, active commits calendar tracker, and repositories card listings.
6. **SEO & Metadata Hardening:** Customized XML Sitemaps, robots crawler regulations, unique meta-tags mapping with `react-helmet-async`, and clean custom canonical definitions.
7. **Production Optimization:** Pre-configured Vercel routing rewrites rules, fully green TypeScript strict compilation parameters, and optimized bundle split ratios.

---

## 📂 Folder Structure

```text
/
├── public/                 # Static Assets Folder
│   ├── favicon/            # Browser Icon Sizes
│   ├── icons/              # Dynamic SVGs and Logos
│   ├── images/             # Optimized Project screenshots and graphics
│   ├── resume/             # PDF Credentials
│   │   └── resume-placeholder.pdf # Professional Resume file
│   ├── robots.txt          # SEO Crawling rules
│   └── sitemap.xml         # XML Sitemap definitions
├── src/                    # Source Directory
│   ├── App.jsx             # Router definition, Suspense, and Root boundaries
│   ├── main.jsx            # Entrypoint file
│   ├── index.css           # Global Tailwind CSS Imports and Theme specifications
│   ├── components/         # Reusable Layout components (Navbar, Footer, Cursor, Cards)
│   ├── layouts/            # Page structures (Page transitions wrappers, Scroll managements)
│   ├── context/            # Global React state (Language, Theme)
│   ├── data/               # Structuring JSON records (Timeline, Skills, Projects, Blogs)
│   │   ├── about.js        # Timeline achievements, milestones
│   │   ├── experience.js   # Work experience listings
│   │   ├── projects.js     # Projects database
│   │   ├── skills.js       # Technology metadata
│   │   ├── translations.js # English & Marathi translation pairs
│   │   └── theme.js        # Styling and theme key constants
│   └── pages/              # Lazy loaded pages
│       ├── Home.jsx        # Landing hub with statistics, highlights
│       ├── About.jsx       # Personal narrative, career timelines
│       ├── Skills.jsx      # Skills lists and details
│       ├── Projects.jsx    # Project filters
│       ├── ProjectDetails.jsx # Detailed project markdown/cards
│       ├── Experience.jsx  # Experience timeline
│       ├── Education.jsx   # Academic milestones
│       ├── Certificates.jsx # Verified certifications grid
│       ├── Resume.jsx      # PDF Viewer and document actions
│       ├── GitHub.jsx      # Repository stats and grid
│       ├── Blog.jsx        # Blog layout
│       ├── BlogDetails.jsx # Blog post viewer
│       └── Contact.jsx     # Contact interactive layout and socials links
├── vercel.json             # Vercel SPA redirects rules
├── tsconfig.json           # Type configurations
├── vite.config.ts          # Build plugin rules
├── package.json            # Scripts and packages manifest
└── .env.example            # Empty sample environment keys
```

---

## 🛠️ Installation & Local Development

### Prerequisites
- **Node.js:** v18.0.0 or higher
- **npm:** v9.0.0 or higher

### Step 1: Clone and Enter Directory
```bash
git clone https://github.com/prathameshagalave/portfolio.git
cd portfolio
```

### Step 2: Install Base Dependencies
```bash
npm install
```

### Step 3: Run Dev Server Locally
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000` to preview the local environment.

---

## 📦 Build Commands

- **Local Compilation Check:** Runs TypeScript static checker without building.
  ```bash
  npm run lint
  ```
- **Production Asset Build:** Bundles, optimizes, and outputs raw indexable files in `/dist`.
  ```bash
  npm run build
  ```
- **Preview Production Build:** Locally runs the compiled static `/dist` directory.
  ```bash
  npm run preview
  ```

---

## ☁️ Vercel Deployment

The project is fully pre-configured for **instant zero-config deployment on Vercel**.

1. Connect your GitHub repository to Vercel.
2. Select **Vite** as the framework template.
3. Configure the following build variables:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. The pre-configured `vercel.json` rewrite maps will instantly bypass route refresh 404 errors!

---

## 📘 Customization Guide

### How to Add Projects
Open `src/data/projects.js`. Create a new entry within the `projectsData` array:
```javascript
{
  slug: "my-awesome-tool",
  title: "Awesome Tool Name",
  category: "Full Stack", // e.g. "Full Stack", "AI", "Frontend"
  description: "Brief summary of the app.",
  thumbnail: "/images/project-preview.jpg",
  technologies: ["React", "FastAPI", "MongoDB"],
  githubUrl: "https://github.com/...",
  liveUrl: "https://..."
}
```

### How to Add Certificates
Open `src/data/about.js` or `src/data/certificates.js` (or whichever matching file handles the schema) and append a new certificate item matching the schema:
```javascript
{
  id: "cert-new-uuid",
  title: "Advanced Machine Learning with Python",
  issuer: "Google",
  date: "2026-05",
  credentialId: "G-123456",
  verificationUrl: "https://verify.coursera.org/..."
}
```

### How to Update Resume PDF
1. Save your new resume PDF file as `resume-placeholder.pdf`.
2. Move it to the `/public/resume` folder, overwriting the existing placeholder file:
   ```text
   /public/resume/resume-placeholder.pdf
   ```
3. Update the resume download parameters in `src/data/resume.js` or translation fields if you wish to adjust metadata text labels.

### How to Add Blog Articles
Open `src/data/blog.js` (or inline blog registry). Add a new item to the registry with structured content or markdown:
```javascript
{
  slug: "mastering-fastapi",
  title: "Mastering Production FastAPI Architectures",
  excerpt: "A deep dive into router splitting, background tasks, and connection pools.",
  date: "2026-07-13",
  author: "Prathamesh Agalave",
  readTime: "7 min read",
  category: "Backend Development",
  content: "## Step 1: Async Handlers...\nFastAPI handles concurrent requests through..."
}
```

### How to Change Contact Information
Open `src/data/socialLinks.js` or check `Contact.jsx` parameters:
- To modify standard translation text blocks, locate translation pairs inside `src/data/translations.js` for both `'en'` and `'mr'` categories.
- Replace email parameters with `prathameshagalave38@gmail.com`.

---

## 📈 Future Improvements

1. **Persistent Cloud Firestore Integration:** Move the local storage stats module, message feedback registry, and newsletter forms into verified Firestore instances.
2. **Serverless AI Bot Routing:** Upgrade the client-side Chatbot keyword routing into a secured serverless API proxy using `@google/genai` on Cloud Run to query live context vectors.
3. **Automated Blog Headless CMS Sync:** Interface the blog engine with dynamic Markdown files stored directly in private GitHub repositories or a Contentful GraphQL API.

---

## 📄 License
This project is for personal showcase and career recruitment portfolios of **Prathamesh Agalave**. All rights reserved.
