# Agent Prompt: Build My Personal Portfolio Website

## Role

You are an expert front-end developer and creative designer. Build a complete, production-ready personal portfolio website for me, following the brief below. Ask no questions unless something is truly blocking; make sensible decisions and note your assumptions at the end.

> **Note:** All personal data below is DUMMY placeholder content. Keep all content in ONE easy-to-edit file (e.g. `data.js` or `content.json`) so I can replace it later without touching the layout code.

---

## 1. Goal

Build a **personal brand** website that presents me as a software developer who is expanding into networking. It should feel memorable, confident, and personal, not like a generic template.

## 2. Personal Info (dummy)

- **Full name:** Alex Sharma
- **Display name / handle:** @alexbuilds
- **Location:** Kathmandu, Nepal
- **Currently:** Working as a software developer and studying networking (CCNA path) in my spare time
- **Tagline:** "I build software, then I learn how it travels."
- **Short bio:**
  I'm a software developer who loves turning ideas into working products. Curiosity about how data actually moves across the internet pulled me into networking, and now I'm learning both sides: the code and the cables. I share my progress publicly and enjoy building things that connect people and systems.

## 3. Work Experience (dummy)

| Company                      | Role                 | Dates               | Highlights                                                                                  |
| ---------------------------- | -------------------- | ------------------- | ------------------------------------------------------------------------------------------- |
| TechNova Pvt. Ltd. (current) | Software Developer   | Jan 2024 – Present  | Built REST APIs serving 10k+ users; Cut page load time by 40%; Mentored 2 junior devs       |
| PixelCraft Studio            | Junior Web Developer | Jun 2022 – Dec 2023 | Delivered 12+ client websites; Introduced reusable component library; Set up CI/CD pipeline |
| Freelance                    | Web Developer        | 2021 – 2022         | Built landing pages and small business sites for local clients                              |

## 4. Education & Certifications (dummy)

- B.Sc. in Computer Science, Sample University (2018 – 2022)
- CCNA (in progress, expected 2027)
- Responsive Web Design Certification (freeCodeCamp)

## 5. Skills (dummy)

**Development:** JavaScript, TypeScript, Python, React, Node.js, HTML/CSS, Git, REST APIs, SQL
**Networking (learning):** TCP/IP, Subnetting, Routing & Switching basics, VLANs, DNS/DHCP, Linux CLI, Wireshark, Cisco Packet Tracer
**Tools:** VS Code, Docker, GitHub Actions, Postman

Show skills as a visual element (animated tags, a skill map, or progress rings), not a plain list. Mark networking skills with a "Currently learning" badge.

## 6. Projects (dummy)

1. **TaskFlow**: A team task manager with real-time updates. _Tech: React, Node.js, WebSockets._ Links: GitHub `#`, Live `#`
2. **PacketLens**: A small tool that parses and visualizes network packet captures. _Tech: Python, Scapy, Flask._ Links: GitHub `#`
3. **SubnetPro**: An interactive subnet calculator and practice quiz for CCNA students. _Tech: JavaScript, HTML/CSS._ Links: GitHub `#`, Live `#`
4. **DevLog**: A personal blog engine built from scratch. _Tech: Next.js, Markdown._ Links: GitHub `#`

Each project card needs a title, description, tech tags, links, and a hover or expand interaction.

## 7. Links & Contact (dummy)

- **Email:** alex@example.com
- **GitHub:** https://github.com/alexbuilds
- **LinkedIn:** https://linkedin.com/in/alexbuilds
- **Optional:** Twitter/X, Dev.to

Include a contact section with a working-looking form (front-end only is fine) and social icons.

---

## 8. Design Direction: Bold & Creative

- **Vibe:** Big personality. Oversized typography, strong color contrast, playful but polished.
- **Colors:** Pick a bold palette (e.g. electric violet + hot coral + near-black, or neon lime on deep navy). Support a dark/light toggle.
- **Typography:** Expressive display font for headings (e.g. Space Grotesk, Clash Display, Syne) paired with a clean readable body font. Use fonts from Google Fonts.
- **Layout:** Asymmetric sections, large hero, generous whitespace, creative section dividers. Avoid a boxed, template-like look.
- **Motion:** Smooth scroll reveals, a custom cursor or hover effects, animated hero text, subtle parallax. Keep it performant and respect `prefers-reduced-motion`.
- **Signature touch:** Add one unique element tied to my story, such as a "packet traveling between nodes" animation in the hero or a network-topology-style background.

## 9. Required Sections (in order)

1. **Hero:** Name, tagline, "currently" status, CTA buttons (View Work / Contact)
2. **About:** Bio, location, what I'm doing now
3. **Experience:** Timeline layout
4. **Skills:** Visual, with "Currently learning" networking badges
5. **Projects:** Featured project cards
6. **Learning Journey:** A short section or timeline showing my move from dev to networking
7. **Contact:** Form + social links
8. **Footer:** Copyright, quick links, back-to-top

## 10. Technical Requirements

- **Stack:** Next.js + Tailwind CSS (or plain HTML/CSS/JS if simpler). Choose one and say which.
- Fully **responsive** (mobile-first), tested at 360px, 768px, 1280px+
- **Accessible:** semantic HTML, alt text, keyboard navigation, good color contrast
- **SEO:** proper title, meta description, Open Graph tags
- **Performance:** optimized images, lazy loading, aim for 90+ Lighthouse scores
- Clean, commented code and a clear folder structure
- All editable content centralized in one data file

## 11. Deliverables

1. The complete working project with all files
2. A `README.md` with setup, run, and deploy steps (Vercel or Netlify)
3. A short list of where to edit my content
4. A brief summary of design decisions and any assumptions made

## 12. Working Rules

- Build step by step: plan the structure first, then code section by section.
- Do not use lorem ipsum. Use the dummy content above.
- Do not invent real company names, certifications, or claims beyond what's listed here.
- When finished, review the result against the checklist in sections 8-10 and fix gaps before reporting back.

---

## My Notes for Later (replace dummy data)

- [ ] Real name and bio
- [ ] Real work history
- [ ] Real projects and links
- [ ] Real social links and email
- [ ] Profile photo (add to `/public`)
- [ ] Resume PDF (optional)
