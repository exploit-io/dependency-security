# 📊 Dependency Network Structure & Security Vulnerabilities in Software Supply Chains

Interactive, animated bilingual (English 🇬🇧 & Persian 🇮🇷 · RTL & LTR) academic presentation based on:

> **Yoo, E., Craighead, C. W., & Samtani, S. (2025).** *Dependency Network Structure and Security Vulnerabilities in Software Supply Chains.* Journal of Management Information Systems, 42(4), 1149–1176. DOI: `10.1080/07421222.2025.2561385`

## 🔗 Links

- 🌐 **Live Slides (GitHub Pages):** https://exploit-io.github.io/dependency-security/
- 💻 **GitHub Repository:** https://github.com/exploit-io/dependency-security

## ✨ Features

- 🧩 **9 Interactive Complex-Networks Slides** covering graph topology, Normal Accident Theory, dependency reachability matrices, causal identification, regression results, Figure 2 marginal effects, horizontal vs. vertical complexity decomposition, and SBOM/SOC governance.
- 🌍 **Full English & Persian (RTL/LTR) Support** toggled directly from the bottom control bar. 🇮🇷 **Persian is the default language on load.** Use `L` to toggle.
- 🎤 **Spoken Presentation Transcript** with live demo cues and transitions, viewable in-app and downloadable as a formatted PDF in English, Persian, or Bilingual layouts.
- 📦 **Source + Docker `.zip` Export** directly from the control bar.
- 🐳 **Dockerized Deployment** via multi-stage Node 22 + Nginx 1.27 Alpine container.
- ⌨️ **Keyboard Shortcuts:** `←` / `→` navigate slides · `Space` next · `PageUp` / `PageDown` · `T` transcript · `L` language toggle · `Esc` close modal.

## 🛠️ Build Commands

```bash
# Install dependencies
npm install

# Development server (http://localhost:3000)
npm run dev

# Production build (outputs to dist/)
npm run build

# Preview production build locally
npm run preview

# Typecheck
npm run lint
```

## 🐳 Run with Docker Compose

```bash
# Build and start the container
docker compose up --build -d
```

Then open http://localhost:8080 🌐 (healthcheck at http://localhost:8080/health)

```bash
# Stop the container
docker compose down
```

## 🚀 Deployment

The site is automatically deployed to **GitHub Pages** via GitHub Actions on every push to `main` using `.github/workflows/deploy.yml`. 🎉

## 📁 Project Structure

```
├── index.html                  # Entry HTML
├── src/
│   ├── App.tsx                 # Main app + slide navigation
│   ├── components/             # Bottom control bar, transcript modal
│   ├── slides/                 # 9 interactive slide components
│   ├── data/                   # UI strings + transcript data
│   └── utils/                  # PDF + source-zip export
├── Dockerfile                  # Multi-stage Node 22 → Nginx 1.27 build
├── docker-compose.yml          # Docker Compose setup
├── nginx.conf                  # Nginx config
└── vite.config.ts              # Vite configuration
```
