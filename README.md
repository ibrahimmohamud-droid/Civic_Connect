# CivicConnect

**Project maintainer:** Manna Ibrahim

CivicConnect is a responsive civic-information platform prototype that brings
public projects, economic indicators, politician profiles, opportunities, citizen
reports, and community statistics into one accessible workspace.

> CivicConnect helps citizens discover opportunities, understand public data,
> follow local projects, and explore how community issue reporting could work in
> a unified digital service.

## Project Status

This repository contains a frontend prototype. It uses local JSON demonstration
data and browser state; it does not connect to government systems, create real
accounts, or submit official reports. Names, figures, records, opportunities, and
project details are examples for interface demonstration.

## Features

- Responsive national civic dashboard
- Public-project budgets, timelines, progress, and feedback
- Politician search and profile insights
- Scholarships, jobs, grants, internships, and tender discovery
- Economic indicators and community statistics
- Citizen issue-reporting interface
- AI civic-insight demonstration
- Notifications, profile, settings, and account-flow prototypes
- Location preference stored locally in the browser
- Light and dark presentation modes

## Technology Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React
- Framer Motion

## Run Locally

Requirements: Node.js 20.19-20.x or 22.12 or newer, plus pnpm 10 or newer.

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Production Build

```bash
pnpm build
pnpm preview
```

## Project Structure

```text
src/
├── components/    Reusable interface components
├── data/          Demonstration JSON and typed mock data
├── hooks/         Browser-state hooks
├── layouts/       Global navigation and page shell
├── pages/         CivicConnect feature pages
├── services/      Mock data-access layer
├── types/         Shared TypeScript definitions
└── utils/         Formatting helpers
```

## Documentation

Read [System Working, Limitations, and Challenges](docs/SYSTEM_WORKING_AND_LIMITATIONS.md)
for the architecture, page flow, data model, limitations, development challenges,
and suggested path from prototype to a production civic platform.

## Responsible Use

Public-interest software must distinguish verified records from demonstrations.
Before real deployment, CivicConnect would need authoritative data integrations,
security and privacy controls, content moderation, accessibility testing, legal
review, and clear ownership by participating public institutions.
