# Transport

Transport is a responsive passenger-facing ride service prototype built with Next.js. It currently provides a sign-in experience, passenger registration, a dashboard, and a ride booking interface. The project is primarily static UI and does not yet include authentication, ride state, payments, or a backend API.

## Features

- Sign-in and account creation screens
- Mobile Money provider and currency fields during signup
- Passenger dashboard with ride, membership, and support shortcuts
- Ride booking form with pickup, drop-off, time, and passenger count
- Desktop sidebar and mobile horizontal navigation
- Time-aware dashboard greeting and passenger initials
- Responsive Tailwind CSS interface

## Route map

| Route | Status | Description |
| --- | --- | --- |
| `/` | Implemented | Passenger sign-in page |
| `/signup` | Implemented | Passenger account creation form |
| `/dashboard` | Implemented | Passenger dashboard |
| `/dashboard/bookRide` | Implemented | Ride booking form |
| `/dashboard/bookedRides` | Placeholder | Reserved for upcoming and previous rides |
| `/dashboard/giftRide` | Placeholder | Reserved for gifting a ride |
| `/dashboard/giftedRides` | Placeholder | Reserved for gifted ride history |
| `/dashboard/subscriptions` | Placeholder | Reserved for membership management |
| `/dashboard/profile` | Placeholder | Reserved for passenger profile settings |
| `/dashboard/notifications` | Placeholder | Reserved for notification history |
| `/dashboard/feedback` | Placeholder | Reserved for feedback |
| `/dashboard/issueReport` | Placeholder | Reserved for support issue reports |

Forms and buttons are currently presentational. They do not submit to an API, persist data, or validate beyond native HTML form constraints. The dashboard also uses fixed passenger data (`Alex Morgan`) and a static upcoming-rides state.

## Technology stack

- Next.js 16.5 App Router
- React 19
- TypeScript 7 with strict type checking
- Tailwind CSS 4
- PostCSS
- Turbopack
- React Icons
- Biome 2 for linting and formatting

## Project structure

```text
app/
  layout.tsx                 # Root document layout
  page.tsx                   # Sign-in route
  globals.css                # Tailwind CSS entry point
  signup/
    page.tsx                 # Passenger signup route
  components/
    PassengerSidebar.tsx     # Desktop sidebar and mobile navigation
    PassengerTopbar.tsx      # Greeting, notifications, and passenger identity
  dashboard/
    page.tsx                 # Passenger dashboard
    bookRide/page.tsx        # Ride booking form
    bookedRides/page.tsx     # Placeholder route
    giftRide/page.tsx        # Placeholder route
    giftedRides/page.tsx     # Placeholder route
    subscriptions/page.tsx   # Placeholder route
    profile/page.tsx         # Placeholder route
    notifications/page.tsx   # Placeholder route
    feedback/page.tsx        # Placeholder route
    issueReport/page.tsx     # Placeholder route
postcss.config.mjs           # Tailwind PostCSS plugin
next.config.ts               # Next.js and Turbopack configuration
tsconfig.json                # Strict TypeScript configuration
package.json                 # Dependencies and npm scripts
```

## Requirements

- Node.js 20.9 or newer
- npm

No environment variables or external services are currently required.

## Getting started

Install the locked dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production build:

```bash
npm run build
npm run start
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Next.js with Turbopack |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the production build |
| `npm run lint` | Runs the Biome project check |
| `npm run format` | Applies Biome formatting to project files |

## Development notes

- App Router pages are defined with `page.tsx` files under `app/`.
- [app/globals.css](/workspaces/Transport/app/globals.css) imports Tailwind CSS; most component styles use utility classes directly in JSX.
- Shared passenger navigation lives in [app/components/PassengerSidebar.tsx](/workspaces/Transport/app/components/PassengerSidebar.tsx). The top bar lives in [app/components/PassengerTopbar.tsx](/workspaces/Transport/app/components/PassengerTopbar.tsx).
- TypeScript uses strict mode and Next.js's bundler module resolution.
- There is no `public/` directory yet; add static assets there when needed.

## Known prototype gaps

- Authentication and Google sign-in are not connected.
- The ride booking form does not create or save rides.
- The dashboard's membership, ride history, gifted rides, profile, feedback, notification, and issue pages remain empty.
- Several dashboard shortcuts use hash fragments or incomplete route targets and should be replaced by real App Router links as the routes are built.
