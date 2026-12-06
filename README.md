# Transport

Transport is a minimal Next.js web application starter. It currently renders a single welcome page and provides the project structure for building a transportation-focused interface.

## Technology stack

- Next.js 16 with the App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Turbopack
- Biome for linting and formatting

## Project structure

```text
app/
  layout.tsx    # Root HTML layout and global styles
  page.tsx      # Main welcome page
  globals.css   # Tailwind CSS entry point
public/         # Static assets, when added
```

Key configuration files:

- `next.config.ts` - Next.js and Turbopack configuration
- `postcss.config.mjs` - Tailwind CSS PostCSS integration
- `tsconfig.json` - TypeScript compiler options
- `package.json` - Dependencies and npm scripts

## Requirements

- Node.js
- npm

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates a production build |
| `npm run start` | Runs the production build |
| `npm run lint` | Checks the project with Biome |
| `npm run format` | Formats files with Biome |

## Development notes

- Add routable pages and layouts under `app/`.
- Shared styles can be added to `app/globals.css`; Tailwind utility classes are available in components.
- Place static files such as images and documents in `public/`.
- The TypeScript configuration is strict-mode enabled (`strict: true`) and emits compiled JavaScript.
