# KrishiHaat

KrishiHaat is a Next.js 15 application for browsing and pre-ordering agricultural batches. It uses the App Router, TypeScript, React 19, Tailwind CSS, Better Auth for session handling, and a separate HTTP API configured through environment variables.

## Technology stack

- Next.js 15 App Router
- React 19 and React DOM
- TypeScript with strict mode
- Tailwind CSS 3
- Better Auth React client
- External REST API

## Getting started

```bash
npm install
npm run dev
```

The development server normally runs at `http://localhost:3000`.

Configure the application with environment variables before starting it:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_AUTH_URL=http://localhost:5000
```

Both variables should point to the same backend origin so the session cookie created during login is sent with authenticated API requests. If `NEXT_PUBLIC_AUTH_URL` is omitted, the auth client uses `NEXT_PUBLIC_API_URL`. In production, the backend configures its auth cookie for secure cross-site requests. Additional variables used by features in the project may also be required.

Available npm scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production server |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |

## Project architecture

```text
krishihaat/
├── public/
│   └── crops/                 # Crop/category image assets
├── src/
│   ├── api/                   # REST API request modules
│   ├── app/                   # App Router pages, layout, and global styles
│   ├── components/            # Feature and reusable UI components
│   ├── context/               # Application React contexts
│   ├── data/                  # Static/domain TypeScript data modules
│   ├── hooks/                 # Shared React hooks
│   ├── lib/                   # Auth, formatting, validation, and utility modules
│   └── types/                 # Shared TypeScript types
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

Generated/build directories such as `.next/`, installed dependencies in `node_modules/`, and environment/IDE-specific files are not source architecture folders.

## Folder responsibilities

### `src/app/`

This directory contains route segments and the root application layout.

| Path | Responsibility |
| --- | --- |
| `src/app/layout.tsx` | Root HTML layout, metadata, fonts, global providers, and global SVG sprite |
| `src/app/page.tsx` | Home page |
| `src/app/batches/page.tsx` | Batch listing page |
| `src/app/food-details/[id]/page.tsx` | Dynamic batch/food details page |
| `src/app/about/page.tsx` | About page |
| `src/app/login/page.tsx` | Login page |
| `src/app/register/page.tsx` | Registration page |
| `src/app/globals.css` | Global Tailwind/application styles |
| `src/app/icon.svg` | Application icon |

The project currently uses Next.js file-system routing. Routes include `/`, `/batches`, `/food-details/[id]`, `/about`, `/login`, and `/register`.

### `src/components/`

Components are grouped by feature and concern:

```text
src/components/
├── about/       # About-page sections
├── auth/        # Authentication layout and forms
├── batch/       # Batch listing, filtering, details, purchasing, and pagination
├── home/        # Home-page sections
├── layout/      # Navbar, footer, page shell, and account controls
└── ui/          # Shared reusable UI primitives
```

Feature components compose reusable pieces from `components/ui/` and layout pieces from `components/layout/`.

### `src/api/`

API modules contain the frontend's HTTP integration:

- `batches.ts` — batch list, open/home batch, and batch-detail requests
- `orders.ts` — order creation
- `cached.ts` — React request caching/deduplication helpers
- `client.ts` — shared API error handling

Requests are sent to `NEXT_PUBLIC_API_URL`; the batch API currently expects paths under `/api/v1/batches`, and order creation uses `/api/v1/orders`.

There is no Next.js API route directory or built-in fake backend in the current `src/app/` structure. Data is expected to come from the configured external API unless a feature uses a separate static/local source.

### `src/context/`

- `AuthContext.tsx` provides the application-level login state, current user, role, session loading state, logout, and session refresh. It is backed by the Better Auth client.
- `NavigationContext.tsx` manages shared navigation state used by the application.

The root layout wraps the application with authentication, navigation, and toast providers.

### `src/data/`

Contains static/domain TypeScript modules for batches, crops, IDs, orders, payments, and users. These modules are separate from `src/api/`; consumers should distinguish static/local seed data from live REST responses.

### `src/hooks/`

Contains shared React hooks:

- `useDismiss.ts` — dismissal behavior
- `useMutation.ts` — mutation/loading/error state handling

### `src/lib/`

Contains shared utilities and application configuration helpers, including:

- Better Auth client setup
- authentication redirect helpers
- batch query construction
- class-name merging
- constants
- formatting
- shared styling helpers
- upload/image helpers
- validation helpers

Subdirectories and modules should contain domain-independent or cross-feature logic rather than page-specific component markup.

### `src/types/`

Exports shared domain and API response types. TypeScript modules import from `@/types`; `@/*` is mapped to `./src/*` in `tsconfig.json`.

### `public/`

Contains static assets served directly by Next.js. Crop SVG assets are stored in `public/crops/`.

## Request and state flow

1. Route components/pages in `src/app/` compose feature components.
2. Feature components call modules in `src/api/` for external REST data or use static modules in `src/data/` where applicable.
3. Shared current-user state is provided through `AuthContext.tsx`, backed by `src/lib/auth-client.ts`.
4. Shared navigation and notification state is provided through root-layout contexts.
5. Shared types live in `src/types/`, and reusable helpers live in `src/lib/` or `src/hooks/`.

## Configuration files

- `next.config.mjs` — Next.js configuration
- `postcss.config.mjs` — PostCSS configuration
- `tailwind.config.ts` — Tailwind theme/content configuration
- `tsconfig.json` — TypeScript compiler settings and `@/*` alias
- `package.json` — dependencies and npm scripts
- `.env` — local environment variables (not source-controlled if ignored)
