# Alex Sharma (`@alexbuilds`) — Personal Portfolio

A bold, creative personal portfolio built for a software developer expanding into networking (CCNA path). Designed around the **"Code & Cables"** theme with dark/light mode support, expressive typography (`Syne`, `Plus Jakarta Sans`, `JetBrains Mono`), accessible scroll reveals, and an interactive **Packet Trace** topology diagram.

## Tech Stack

- **Framework:** [TanStack Start](https://tanstack.com/start) (React 19 + Vite 8 + Nitro)
- **3D & Motion:** [Three.js](https://threejs.org/) + [Motion](https://motion.dev/) (`motion/react`)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Linting & Formatting:** [Biome](https://biomejs.dev/)

---

## Getting Started

Install dependencies and start the local development server:

```bash
bun install
bun run dev
```

Open `http://localhost:3000` in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start Vite dev server on port `3000` |
| `bun run build` | Build production client & server bundle (`.output`) |
| `bun run preview` | Preview the production build locally |
| `bun run check` | Run Biome lint + formatting checks |
| `bunx tsc --noEmit` | Run TypeScript typechecking |

---

## Where to Edit Your Content

All personal data, work history, education, skills, projects, journey milestones, and contact links are centralized in **one file**:

- **`src/data/portfolio.ts`** — Update `seo`, `personal`, `experience`, `education`, `skillGroups`, `projects`, `journey`, and `contact` without touching any layout components.

Optional static assets in `/public`:

- **Profile Photo:** Drop your photo into `public/profile.jpg` and set `personal.avatarPath` in `src/data/portfolio.ts` to `"/profile.jpg"`.
- **Resume PDF:** Drop your PDF into `public/resume.pdf` and set `personal.resumeUrl` in `src/data/portfolio.ts` to `"/resume.pdf"`.
- **Favicon:** Replace `public/favicon.svg` if you want a custom site icon.

---

## Project Structure

```text
public/
  favicon.svg                 # Custom SVG icon
src/
  data/
    portfolio.ts              # Centralized editable content & SEO metadata
  hooks/
    useTheme.ts               # Dark/light mode persistence
    useReveal.ts              # Reduced-motion-safe scroll reveal observer
  components/
    Navbar.tsx                # Sticky header, gliding active pill, theme toggle
    CursorGlow.tsx            # Fine-pointer ambient cursor spotlight
    ScrollField3D.tsx         # Ambient Three.js 3D scroll tunnel
    ScrollProgressBar.tsx     # Top scroll telemetry bar & layer indicator
    ProtocolMarquee.tsx       # Kinetic scroll-drifting protocol marquee
    HeroScene3D.tsx           # Interactive Three.js 3D Network Core
    SkillCube3D.tsx           # Interactive 3D OSI/Stack layer sculpture
    TiltCard3D.tsx            # Pointer-tracked 3D perspective tilt card
    MagneticButton.tsx        # Spring-physics magnetic CTA wrapper
    SectionDivider.tsx        # Scroll-animated editorial section headings
    PacketTopology.tsx        # 2D SVG fallback for HeroScene3D
    HeroSection.tsx           # 1. Hero
    AboutSection.tsx          # 2. About
    ExperienceSection.tsx     # 3. Experience & Education/Certifications
    SkillsSection.tsx         # 4. Visual Skills Map & "Currently learning" badges
    ProjectsSection.tsx       # 5. Featured Projects with 3D tilt & expandable drawer
    JourneySection.tsx        # 6. Learning Journey timeline
    ContactSection.tsx        # 7. Contact form, copy-email, social links
    Footer.tsx                # 8. Footer & Back-to-top
  routes/
    __root.tsx                # HTML shell, SEO meta tags, Google Fonts, FOUC guard
    index.tsx                 # Main portfolio page assembling all sections
  styles.css                  # Theme tokens (light & dark), typography, animations
```

---

## Deployment (Vercel or Netlify)

### Deploy on Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Keep the detected settings or configure:
   - **Build Command:** `bun run build`
   - **Install Command:** `bun install`
4. Click **Deploy** (Nitro automatically outputs a Vercel-compatible build, or set `NITRO_PRESET=vercel` if needed).

### Deploy on Netlify

1. Push this repository to your Git provider.
2. Create a new site from Git in [Netlify](https://app.netlify.com/).
3. Configure build settings:
   - **Build Command:** `NITRO_PRESET=netlify bun run build`
   - **Publish Directory:** `.output/public`
4. Click **Deploy site**.
