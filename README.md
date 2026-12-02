<div align="center">

<img src=".github/assets/banner.svg" alt="Clinic Website: a premium multi-practice website with online booking" width="100%">

<br>

![Next.js](https://img.shields.io/badge/Next.js_16-10343a?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-10343a?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-10343a?style=for-the-badge&logo=typescript&logoColor=3178C6)
![Three.js](https://img.shields.io/badge/Three.js-10343a?style=for-the-badge&logo=threedotjs&logoColor=white)
![Cal.com](https://img.shields.io/badge/Cal.com_booking-10343a?style=for-the-badge&logo=caldotcom&logoColor=white)

**[Features](#features) · [Quick start](#quick-start) · [Configuration](#configuration) · [Deploy](#deploy) · [Project structure](#project-structure)**

</div>

<br>

A premium website template for professional practices. One setting switches the whole site between five kinds of
business, each with its own services, wording and search-engine data:

| `NEXT_PUBLIC_VERTICAL` | Business |
|---|---|
| `dental` (default) | Dental clinic |
| `cosmetic` | Cosmetic clinic |
| `physio` | Physiotherapy practice |
| `law` | Law firm |
| `accounting` | Accounting practice |

<p align="center">
  <img src=".github/assets/screenshot.jpg" alt="Clinic Website home page with a 3D tooth beside the headline" width="100%">
</p>

## Features

| | |
|---|---|
| **3D hero** | A Three.js scene (React Three Fiber and Drei) that loads only when needed, so the first paint stays fast. |
| **Full home page** | Problem and solution, services, team, testimonials, animated counters, experience and contact sections, with GSAP, Framer Motion, Lenis smooth scrolling and magnetic links. |
| **Page per service and team member** | `/services/[slug]` and `/team/[slug]` are generated for every entry. |
| **Real online booking** | Reads free time slots and creates appointments through the Cal.com API. |
| **Lead capture** | The contact form POSTs each enquiry as JSON to any webhook: Zapier, Make, a CRM or your own API. |
| **SEO built in** | Generated sitemap, robots.txt and schema.org data matching the business type. |
| **Honest by default** | Empty fields in the business file are hidden on the live site instead of being filled with made-up content. |

## Quick start

**You need:** Node.js 20.9 or newer, and npm.

```bash
git clone https://github.com/Software-Cookie/Clinic-Website.git
cd Clinic-Website
npm install
cp .env.example .env.local      # Windows PowerShell: Copy-Item .env.example .env.local
npm run dev
```

Open **http://localhost:3000**. The site runs without any keys; booking shows no times until Cal.com is connected.

To compare the five identities side by side, open `/preview/dental`, `/preview/cosmetic`, `/preview/physio`,
`/preview/law` or `/preview/accounting`.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Builds the production site |
| `npm start` | Serves the production build |
| `npm run typecheck` | Checks all TypeScript |

## Configuration

### 1. Business details

Everything about the practice lives in one file, [`src/config/business.ts`](src/config/business.ts): name, phone,
WhatsApp, email, address, opening hours, team, testimonials, prices and story. Fill in only what is real; anything left
empty is hidden.

### 2. Environment variables

Set these in `.env.local` for local work, and in your host's settings for production.

| Variable | Required | What it does |
|---|---|---|
| `NEXT_PUBLIC_VERTICAL` | No | `dental`, `cosmetic`, `physio`, `law` or `accounting`. Defaults to `dental`. |
| `NEXT_PUBLIC_SITE_URL` | Yes, in production | Public address of the site, used for SEO metadata and the sitemap. |
| `CAL_API_KEY` | For booking | Your Cal.com API key. |
| `CAL_EVENT_TYPES` | For booking | JSON mapping a service slug, or `service:team-member`, to a Cal.com event type ID, e.g. `{"check-ups":123456,"implants:jane-doe":123458}` |
| `LEAD_WEBHOOK_URL` | For the contact form | Each enquiry is POSTed here as JSON. |

## Deploy

1. Push your copy to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Add the environment variables above under **Settings → Environment Variables**.
4. Click **Deploy**. Every later push to `main` redeploys automatically.

## Project structure

```
src/
  app/
    api/booking/        slots and create: Cal.com integration
    api/contact/        forwards enquiries to LEAD_WEBHOOK_URL
    services/[slug]/    one page per service
    team/[slug]/        one page per team member
    preview/[id]/       side-by-side preview of each identity
    sitemap.ts, robots.ts
  components/           Hero, Problem, Services, Team, Testimonials, Booking, Contact, ...
  components/three/     the lazy-loaded 3D stage
  config/
    business.ts         the only file a practice needs to edit
    verticals.ts        services and copy for the five business types
  lib/cal.ts            Cal.com API client
```

## Tech stack

Next.js 16 (App Router, API routes), React 19, TypeScript, Tailwind CSS v4, Three.js with React Three Fiber and Drei,
GSAP, Framer Motion, Lenis and the Cal.com API.

<div align="center">
<br>
<img src=".github/assets/footer.svg" width="100%" alt="">
<sub>Built by <a href="https://github.com/Software-Cookie">Sivaprasad Pearlapaati</a> · <a href="https://sivaprasad.live">sivaprasad.live</a></sub>
</div>
