# Dependency Network Structure & Security Vulnerabilities in Software Supply Chains

Interactive, animated bilingual (English & Persian / RTL & LTR) academic presentation based on:

> **Yoo, E., Craighead, C. W., & Samtani, S. (2025).** *Dependency Network Structure and Security Vulnerabilities in Software Supply Chains.* Journal of Management Information Systems, 42(4), 1149–1176. DOI: `10.1080/07421222.2025.2561385`

## Features
- **9 Interactive Complex-Networks Slides** covering graph topology, Normal Accident Theory, dependency reachability matrices, causal identification, regression results, Figure 2 marginal effects, horizontal vs. vertical complexity decomposition, and SBOM/SOC governance.
- **Full English & Persian (RTL/LTR) Support** toggled directly from the bottom control bar.
- **Spoken Presentation Transcript** with live demo cues and transitions, viewable in-app and downloadable as a formatted PDF in English, Persian, or Bilingual layouts.
- **Dockerized Deployment** via multi-stage Node 22 + Nginx 1.27 Alpine container.

## Run with Docker Compose
```bash
docker compose up --build -d
```
Then open [http://localhost:8080](http://localhost:8080).

## Run Locally (Development)
```bash
npm install
npm run dev
```
Then open [http://localhost:3000](http://localhost:3000).
