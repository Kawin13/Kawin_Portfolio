# Kawin.D — Developer Portfolio

Personal developer portfolio for **Kawin D** (**Full-Stack Developer | AI & Data Science**), built with **React**, **TypeScript**, **Vite**, and **Framer Motion**.

**Live Website:** [kawin-portfolio.vercel.app](https://kawin-portfolio.vercel.app/)  
**Repository:** [github.com/Kawin13/Kawin_Portfolio](https://github.com/Kawin13/Kawin_Portfolio)

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat&logo=vite&logoColor=white)](https://vite.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11.15-0055FF?style=flat&logo=framer&logoColor=white)](https://www.framer.com/motion/)

---

## Overview

Designed with a minimal dark monochrome aesthetic (`#141414` / `#181818` alternating surface hierarchy, subtle hairline borders, and clean typographic scale), this portfolio presents Kawin's academic background, technical stack, software projects, internship experience, certifications, and direct contact links in a responsive, accessible single-page application.

---

## Key Features & Sections

- **Hero**: Availability indicator, two-line display headline, direct **Contact Me** anchor, one-click **View Resume** PDF viewer (`/resume/Kawin_D_Resume.pdf`), social links, portrait card, and continuous full-color technology logo marquee.
- **About Me**: Academic track (`B.Tech Artificial Intelligence and Data Science`, VSB Engineering College, Karur, `2024–2028`), engineering focus, and spoken languages.
- **Tech Stack**: Categorized skill pills with full-color brand icons across *Programming Languages*, *Frontend Development*, *Backend & Databases*, *AI & Data Science*, and *Development Tools*.
- **Featured Projects**:
  - **Zyntrix AI** — Multi-Model & Local-First AI Orchestration Platform ([GitHub](https://github.com/Kawin13/Zyntrix-AI))
  - **RecoverAI** — Autonomous AI Revenue Recovery Agent ([GitHub](https://github.com/Kawin13/RecoverAi) · [Live Demo](https://recover-ai-rho-steel.vercel.app/))
  - **Crowd Density Monitoring & Management System** — Three-Service Real-Time Occupancy Intelligence Platform ([GitHub](https://github.com/Kawin13/Crowd-density-monitoring-and-management-system))
- **Experience**: Interactive accordion cards covering internships at *TechZolo Technologies LLP*, *Pegasystems Worldwide India Private Limited* (with SmartBridge), and *Infosys Springboard*, paired with a direct **Download My CV** action.
- **Education & Certifications**: Academic records, *NPTEL (IIT Kharagpur)* Cloud Computing (*Elite, 84%*), *Infosys Springboard*, *NASSCOM FutureSkills Prime*, additional coursework, and hackathon participation.
- **Contact & Footer**: Direct email action, one-click copy-email feedback, phone, LinkedIn, GitHub, and minimal section navigation.
- **Accessibility & Motion**: Semantic landmarks, keyboard focus indicators, responsive mobile navigation drawer, and full `prefers-reduced-motion` support (`<MotionConfig reducedMotion="user">`).

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | React 18, TypeScript 5.6, Vite 6 |
| **Styling** | CSS Custom Properties (`tokens.css`, `global.css`, `sections.css`) |
| **Typography** | Manrope, Inter Display, Geist Mono |
| **Animations** | Framer Motion (spring reveals, blur-to-sharp headings, rolling hover text, accordion transitions) |
| **Icons** | Lucide React & custom full-color brand SVG icons |

---

## Project Structure

```text
Kawin_Portfolio/
├── public/
│   ├── images/
│   │   ├── kawin-portrait.jpg
│   │   ├── recoverai-cover.jpg
│   │   └── zyntrix-cover.jpg
│   ├── resume/
│   │   └── Kawin_D_Resume.pdf
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── MotionPrimitives.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   └── TechIcons.tsx
│   ├── data/
│   │   └── portfolio.ts          # Centralized portfolio data and links
│   ├── styles/
│   │   ├── tokens.css            # Color, typography, radius, and layout tokens
│   │   ├── global.css            # Base reset, typography scale, buttons, and motion helpers
│   │   └── sections.css          # Section layouts and responsive breakpoints
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**

### Local Development

```bash
git clone https://github.com/Kawin13/Kawin_Portfolio.git
cd Kawin_Portfolio
npm install
npm run dev
```

The development server runs locally at `http://localhost:5173`.

### Production Build & Preview

```bash
npm run build
npm run preview
```

`npm run build` runs TypeScript type checking (`tsc -b`) followed by the Vite production bundle (`vite build`) into `dist/`.

---

## Updating Portfolio Content

All text, project entries, experience items, skills, certifications, and contact links are centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts). To update the resume PDF, replace [`public/resume/Kawin_D_Resume.pdf`](public/resume/Kawin_D_Resume.pdf).

---

## Contact

- **Email:** [kawindharma@gmail.com](mailto:kawindharma@gmail.com)
- **LinkedIn:** [linkedin.com/in/kawin-dharmaraj-279319273](https://www.linkedin.com/in/kawin-dharmaraj-279319273/)
- **GitHub:** [github.com/Kawin13](https://github.com/Kawin13)
