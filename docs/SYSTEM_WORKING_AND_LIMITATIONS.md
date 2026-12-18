# CivicConnect System Working Limitations and Challenges

## Purpose

CivicConnect is a frontend prototype for a unified civic-information platform.
It explores how citizens could discover opportunities, follow public projects,
review economic and community indicators, learn about political representatives,
and report local problems from one interface.

The current repository demonstrates product design and frontend architecture. It
is not an official government service, and its records must not be treated as
verified public information.

## How the System Works

### Application Shell

`src/App.tsx` maintains the current page in React state and selects the matching
page component. `AppLayout.tsx` provides the sidebar, responsive mobile menu,
search field, notifications, theme control, profile preview, footer, and main
content area.

Navigation is client-side state rather than URL-based routing. Selecting a menu
item changes the displayed component without loading a new HTML page.

### Data Layer

The prototype reads local JSON files and typed arrays from `src/data`. The data
describes projects, politicians, economic indicators, opportunities, reports,
notifications, statistics, and a sample user. `mockService.ts` provides a small
abstraction for selecting records.

No network API or database is used. Reloading the page restores the original
demonstration data.

### Dashboard

The dashboard combines summary metrics, trends, charts, featured opportunities,
public projects, and community reports. Recharts renders the line, bar, area, and
category visualizations. Cards link to the corresponding feature views by changing
the active page state.

### Projects and Opportunities

Project cards summarize budget, location, contractor, status, progress, and
community feedback. Opportunity cards show provider, type, deadline, eligibility,
value, and a match score. Detail pages currently display selected example records
rather than reading a route parameter.

### Civic Reporting

The reporting page demonstrates a citizen issue form and the reports dashboard
shows sample status tracking. Submissions are not transmitted or permanently
stored in the current version.

### Account Screens

Login, registration, email verification, password recovery, profile, and settings
screens demonstrate a possible account journey. They do not authenticate users or
send email. Buttons move between prototype pages only.

### Location Preference

On first use, CivicConnect asks whether the visitor wants to use browser location,
select a place manually, or continue without location. The selected preference is
stored in browser `localStorage`; precise coordinates are not stored by this
prototype.

### Theme Preference

The theme hook stores the light or dark preference in browser storage and applies
the selected background treatment when the application loads.

## Main Components

| Area | Responsibility |
| --- | --- |
| `App.tsx` | Page selection and top-level application state |
| `layouts/` | Shared navigation, header, footer, and responsive shell |
| `pages/` | Feature-level user interfaces |
| `components/` | Reusable cards, buttons, charts, badges, and onboarding |
| `data/` | Demonstration datasets |
| `services/` | Mock data access |
| `hooks/` | Reusable browser-state behavior |
| `types/` | Shared TypeScript contracts |

## Current Limitations

1. There is no backend, database, or API.
2. Login, registration, password reset, and email verification are simulations.
3. Citizen reports are not submitted or saved.
4. Project, politician, economic, and opportunity data is demonstration content.
5. The search box is visual and does not yet search all datasets.
6. Navigation state is not reflected in the URL, so pages cannot be bookmarked or
   shared directly.
7. Detail pages use default sample records instead of route parameters.
8. Dark mode changes the background but does not yet provide a complete dark
   component theme.
9. Location selection does not filter all page data.
10. There is no role-based access for citizens, officials, moderators, or
    administrators.
11. There is no content verification, moderation, appeal, or correction workflow.
12. There is no audit trail for changes to official records.
13. There are no automated unit, integration, accessibility, or end-to-end tests.
14. External demonstration images depend on third-party URLs and may become
    unavailable.
15. Large datasets, slow networks, offline use, localization, and concurrent use
    have not been tested.

## Possible Development Challenges

### Authoritative Data Integration

Real deployment would require agreements and reliable APIs from national and
county institutions. Different agencies may publish inconsistent identifiers,
formats, update schedules, and definitions.

### Trust and Verification

Civic information can affect reputations and public decisions. Every statistic,
project update, politician record, and opportunity would need a source, timestamp,
verification status, correction history, and responsible publisher.

### Privacy and Safety

Citizen reports may contain names, phone numbers, precise locations, images, or
sensitive allegations. The production system would need data minimization,
consent, secure storage, retention rules, redaction, and protection against
retaliation or harassment.

### Moderation and Abuse

Open reporting can attract spam, duplicate reports, misinformation, threats, and
politically motivated manipulation. Moderation must be transparent, appealable,
and appropriately staffed.

### Security

Accounts and administrative tools would require secure authentication, session
management, authorization, rate limiting, encryption, audit logs, monitoring,
backups, and incident response.

### Accessibility and Inclusion

A civic platform must work with keyboards, screen readers, low-cost phones, slow
connections, and multiple languages. Formal WCAG testing and usability research
with diverse communities would be necessary.

### Maintaining Neutrality

Ranking politicians, opportunities, reports, or AI insights can introduce bias.
The system would need published ranking rules, source transparency, human review,
and safeguards against partisan presentation.

### Team Collaboration

Shared changes to types, mock data, cards, and page interfaces can affect many
screens. Contributors should use short-lived branches, focused commits, pull
requests, code review, and a successful production build before merging.

## Recommended Production Roadmap

1. Add React Router and stable URLs for every major page and record.
2. Design an authenticated backend API with PostgreSQL.
3. Define data provenance, verification, correction, and audit requirements.
4. Add citizen, official, moderator, and administrator roles.
5. Implement real search, filtering, pagination, and location-aware queries.
6. Build secure report submission, evidence upload, status tracking, and privacy
   controls.
7. Add source citations and last-updated timestamps to every public record.
8. Complete the dark theme and conduct WCAG accessibility testing.
9. Add unit, component, API, security, and end-to-end test suites.
10. Add continuous integration for type checking, tests, and production builds.
11. Establish moderation, appeal, retention, backup, and incident-response
    policies before public launch.

## Local Verification

Install dependencies and build the project:

Use Node.js 20.19-20.x or Node.js 22.12 or newer.

```bash
pnpm install
pnpm build
```

Run the development server:

```bash
pnpm dev
```

Before a pull request, verify the desktop and mobile layouts, navigation, browser
console, location prompt, charts, forms, and production build output.
