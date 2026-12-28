# CyberEST : La Quête du Campus

Bilingual (**FR / EN**) interactive 3D cybersecurity learning video game built for the Cybersecurity module at **École Supérieure de Technologie de Kénitra (Université Ibn Tofaïl)**.

## Run Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:5173/`.

## Production Build

```bash
npm run build
npm run preview
```

## Features
- Interactive **3D Floating Campus Map** (Three.js + React Three Fiber) with **Day / Night Red Alert** mode and **2D low-graphics** fallback
- **FR / EN live language toggle** on the welcome screen and HUD
- **8 thematic islands** grounded in Pr. Younes CHIHAB’s course slides and 12 student presentations
- Interactive mini-games: CIA Triad Sorter, Phishing Email Inspector, Local Dictionary & Password Policy Lab, Spoofing Detector, Live DDoS Defense (50 Apache workers), VLAN 802.1Q & FortiGate Builder, SQLi/XSS Code Fixer, ISO 27001:2022 Crisis Story, and bilingual Cyber Memory
- **8 verified real-world case files** (CNSS Morocco 2025, Twitter 2020, MyEtherWallet 2018, Mirai/Dyn 2016, Colonial Pipeline 2021, TalkTalk 2015, Samy 2005, WannaCry 2017)
- Learning engine: `ts-fsrs` spaced repetition, Bayesian Knowledge Tracing (BKT), Elo difficulty matching, mastery radar dashboard, 12-question exam mode & printable weak-points sheet

## Documentation
- [CONTENT_REVIEW.md](./CONTENT_REVIEW.md) — source audit, slide citations, and resolved contradictions
- [MODEL.md](./MODEL.md) — transparent learning model equations
- [CREDITS.md](./CREDITS.md) — course, presentation, logo, and library attributions
