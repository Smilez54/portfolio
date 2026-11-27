# Michael Damilare — Production Software Engineer Portfolio

Premium, production-ready developer portfolio and case study showcase for **Michael Damilare**, Full-Stack Software Engineer & Frontend Architect.

Deployed natively on **Cloudflare Pages**.

---

## 🚀 Live Overview & Architecture

- **Live URL Target:** `https://michael-damilare.pages.dev/` (or custom domain)
- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 (Glassmorphic dark-theme, Plus Jakarta Sans, JetBrains Mono)
- **Routing:** React Router v7 with `<ScrollToTop />` and Cloudflare SPA `_redirects`
- **Iconography:** Lucide Icons & Custom SVGs
- **Deployment:** Cloudflare Pages (Edge caching, Cloudflare WAF, SSL/TLS)

---

## 📂 Project Structure

```
michael-damilare-portfolio/
├── dist/                      # Production build output
├── public/                    # Cloudflare Pages static edge configurations
│   ├── _redirects             # /* /index.html 200 (SPA client routing)
│   ├── _headers               # Security & caching headers
│   ├── robots.txt             # Search engine crawler policies
│   └── sitemap.xml            # Full XML sitemap of all 15 project routes
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Sticky glassmorphic nav with status indicator
│   │   ├── Footer.jsx         # Directory, edge hosting badge & contacts
│   │   ├── ProjectCard.jsx    # Standardized project showcase card
│   │   ├── Icons.jsx          # Pixel-perfect GitHub & LinkedIn SVGs
│   │   └── ScrollToTop.jsx    # Route change scroll reset handler
│   ├── data/
│   │   ├── profileData.js     # CV truth: bio, skills matrix, career history
│   │   └── projectsData.js    # 15 deep case studies (11 required sections each)
│   ├── pages/
│   │   ├── HomePage.jsx       # Hero, stats, featured projects, philosophy
│   │   ├── ProjectsPage.jsx   # 15 projects filterable by type & stack
│   │   ├── CaseStudyPage.jsx  # 11-section deep dive with pagination
│   │   ├── ExperiencePage.jsx # Career timeline mapped from CV
│   │   ├── SkillsPage.jsx     # Categorized technical competence matrix
│   │   ├── AboutPage.jsx      # Degree, Meta certifications, remote workflow
│   │   └── ContactPage.jsx    # Validated contact form + mailto fallback
│   ├── App.jsx                # Router definition
│   ├── index.css              # Tailwind v4 import & custom styles
│   └── main.jsx               # React DOM entry point
├── wrangler.toml              # Cloudflare Pages project descriptor
├── vite.config.js             # Vite + Tailwind compiler setup
└── package.json
```

---

## 🛠️ Local Development

```bash
# 1. Navigate to directory
cd michael-damilare-portfolio

# 2. Run local dev server
npm run dev

# 3. Build for production
npm run build
```

---

## 🌐 Deploying to Cloudflare Pages

### Option 1: One-Click Git Deployment (Recommended)
1. Push this folder to your GitHub account: `https://github.com/Smilez54/portfolio` (or chosen repo name).
2. Log into the [Cloudflare Dashboard](https://dash.cloudflare.com/) and go to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select your repository and configure build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy**. Cloudflare Pages will build and deploy your portfolio globally in seconds.

### Option 2: Direct Terminal Deployment via Wrangler CLI
Deploy directly from your machine without waiting for Git:

```bash
# Build the production bundle
npm run build

# Deploy directly to Cloudflare Pages
npx wrangler pages deploy dist --project-name=michael-damilare-portfolio
```

---

## 🛡️ Professional Verification Summary

- **Independently Developed Projects (9):**
  1. Three Ace Group (`https://threeacegroup.com/`)
  2. Three Ace Energy (`https://threeaceenergy.com/`)
  3. Madhelia (`https://madhelia.com/`)
  4. Elan Africa (`https://elanafrica.com/`)
  5. 21Cents (`https://21centsco.com/`)
  6. Oxxygn (`https://oxxygn.co.uk/`)
  7. StrEAT Café NG (`https://www.streatcafe.ng/`)
  8. My Salt Beach (`https://www.mysaltbeach.com/`)
  9. Nuro Paradise (`https://nuroparadise.com/`)

- **Collaborative Projects (6):**
  1. Korvix Systems (`https://korvixsystems.com/`)
  2. MrPaypa (`https://mrpaypa.io/`)
  3. FABS Africa (`https://www.fabs.africa/`)
  4. Epena Law (`https://epena-law.com/`)
  5. StrEAT Café Web App (`https://streatcafe.online/`)
  6. Topaz House of Beauty (`https://topazhouseofbeauty.com/`)

All 15 projects are live, verified, and mapped with accurate technical breakdowns.
