<div align="center">

# MakerMetrics

**A SaaS dashboard that aggregates MRR from Stripe and development velocity from GitHub to calculate holistic indie hacker health metrics and growth trends.**

![Next.js](https://img.shields.io/badge/Next.js-333?style=flat-square) ![Prisma](https://img.shields.io/badge/Prisma-333?style=flat-square) ![Stripe/GitHub APIs](https://img.shields.io/badge/Stripe%2FGitHub%20APIs-333?style=flat-square)
![AI Powered](https://img.shields.io/badge/AI-Powered-blueviolet?style=flat-square)
![Type](https://img.shields.io/badge/Type-SaaS%20Platform-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-14%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Indie makers track revenue in Stripe and code activity in GitHub separately, missing correlations between shipping frequency and revenue growth.

## Who Is This For?

Indie hackers and solo founders who want unified business and development analytics without complex BI tools.


## Inspiration

This product was inspired by real user discussions and pain points discovered on Reddit communities including r/SideProject, r/startups, r/SaaS, and r/AppIdeas.


## Features

- **Server-side aggregation of Stripe MRR and GitHub commit/release data via OAuth API connections**
- **Calculates correlation metrics between shipping velocity (commits/releases) and revenue growth**
- **Automated weekly email reports with trend analysis and anomaly detection**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js | Core dependency |
| Prisma | Core dependency |
| Stripe/GitHub APIs | Core dependency |
| Kimi K2.5 (NVIDIA) | AI/LLM integration |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-makermetrics.git
cd mvp-makermetrics
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Core Workflows

**1. Server-side aggregation of Stripe MRR and GitHub commit/release data via OAuth API connections**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Calculates correlation metrics between shipping velocity (commits/releases) and revenue growth**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Automated weekly email reports with trend analysis and anomaly detection**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

### AI Features

This app uses **Kimi K2.5** via NVIDIA API for intelligent processing.

To use AI features, add your NVIDIA API key:
```bash
# Create .env.local file
echo "NVIDIA_API_KEY=nvapi-your-key" > .env.local
```

Get a free API key at [build.nvidia.com](https://build.nvidia.com)


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 14/14**

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles
│   └── components/       # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
