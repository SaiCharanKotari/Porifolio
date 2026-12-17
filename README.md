# Sai Charan Kotari — Portfolio

Hey! This is the source code for my personal portfolio website, live at [charanpostfolio.web.app](https://charanpostfolio.web.app/).

I’m a B.Tech CSE (AI & Robotics) student at VIT Chennai (2023–2027), and I built this site to keep my projects, security research, certificates, and contact info in one clean place.

## What's Inside

- **About (`/`)**: Quick intro split across three tabs — Software Development, Ethical Hacking, and AI & 3D — along with my resume download.
- **Projects (`/projects`)**: A mix of full-stack builds, security/reverse-engineering work, AI/ML pipelines, and Roblox games, including:
  - [ClipFlow](https://clipflow.cliy.me) — browser-first FFmpeg WASM video clipper backed by Cloudflare Workers
  - **GPT-Go** — Playwright + Chrome DevTools Protocol CLI/API with Burp Suite token-flow mapping
  - **TWIN Health** — chronic disease prediction with separate doctor and patient portals
  - **DeepFake Video Detection** — frame-level face extraction + fine-tuned Xception CNN
  - **Windows DLL Injection & API Hooking** — C++ MinHook framework for runtime-integrity research
  - **Lovable IDOR Disclosure** — privilege-escalation finding reported via HackerOne
  - [SteamHub](https://steamhub.me), **Job Application Mailer**, **Nexus Discord Bot**, **Roblox Games (Luau + Rojo)**, and more
- **Profile & Certificates (`/ProfileCertificates`)**: Links to my GitHub, LinkedIn, live apps, AWS/IBM/IIT Bombay certificates, and education timeline.
- **Contact (`/contact`)**: Direct email and phone links.

## Tech Stack

- **Frontend**: React 19, React Router, Tailwind CSS, DaisyUI
- **Build & Tooling**: Vite, ESLint
- **Hosting**: Firebase Hosting

## Running Locally

```bash
git clone https://github.com/SaiCharanKotari/Porifolio.git
cd Porifolio
npm install
npm run dev
```

To create a production build and deploy to Firebase:

```bash
npm run build
firebase deploy
```
