# KrishiHaat Frontend

## 1. Project Overview & Core Features

KrishiHaat is a web frontend for discovering agricultural batches and managing purchases. It serves buyers, operators, and administrators with public browsing pages, authentication, and role-specific dashboards.

Core UI features:

- Browse batches, filter results, and view batch details.
- Register, sign in with email and password, or use Google sign-in.
- Place orders and view order and payment information.
- Use role-specific dashboards for buyers, operators, and administrators.
- Manage account profiles and operator batch listings.
- Access the AI assistant page.
- Show loading, empty, and error states while fetching data.

## 2. Tech Stack & Project Structure

| Area | Technology |
| --- | --- |
| Framework | Next.js 15 App Router |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| Authentication | Better Auth React client |
| Charts | Recharts |

Main source folders:

```text
src/
├── api/          # API request modules
├── app/          # App Router pages, layouts, and global styles
├── components/   # Feature and shared UI components
├── context/      # Authentication and navigation contexts
├── data/         # Static and domain data modules
├── hooks/        # Shared React hooks
├── lib/          # Auth, API helpers, validation, and utilities
└── types/        # Shared TypeScript types
```

Additional project folders include `public/` for static assets. Route pages and role dashboards are under `src/app/`.

## 3. Prerequisites & Installation

Prerequisites:

- Node.js compatible with the installed Next.js version.
- npm.
- Access to the backend API for live data and authentication.

From a local checkout, install dependencies and start the development server:

```bash
cd frontend
npm install
npm run dev
```

The development server uses Next.js's default local port unless configured otherwise.

## 4. Environment Variables

Create a local `.env` file in the frontend project directory. Use placeholders only; do not commit real credentials.

| Variable | Purpose | Example placeholder |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Base origin used by REST API requests. | `<backend-origin>` |
| `NEXT_PUBLIC_AUTH_URL` | Base origin used by Better Auth. Should match the API origin; if omitted, the API URL is used. | `<backend-origin>` |
| `NEXT_PUBLIC_IMGBB_API_KEY` | Key used by image-upload features. | `<image-upload-api-key>` |

Example:

```env
NEXT_PUBLIC_API_URL=<backend-origin>
NEXT_PUBLIC_AUTH_URL=<backend-origin>
NEXT_PUBLIC_IMGBB_API_KEY=<image-upload-api-key>
```

After changing environment variables, restart the development server. The API and auth origins should point to the same backend so authenticated API requests can use the login session.

## 5. Available Scripts & Troubleshooting

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create an optimized production build. |
| `npm start` | Serve the production build. Run `npm run build` first. |
| `npm run typecheck` | Run TypeScript checks without emitting files. |
| Lint | TODO: No lint script is currently defined in `package.json`. |

Common fixes:

- **API requests fail:** Check that `NEXT_PUBLIC_API_URL` is set to the backend origin and that the backend is reachable.
- **Login succeeds but dashboard requests return 401:** Ensure `NEXT_PUBLIC_AUTH_URL` and `NEXT_PUBLIC_API_URL` use the same backend origin. Confirm that the backend allows credentialed requests from the frontend origin, and sign in again after correcting configuration.
- **Images do not upload:** Check `NEXT_PUBLIC_IMGBB_API_KEY` and restart the frontend after changing it.
- **TypeScript or build errors:** Run `npm install`, then `npm run typecheck` and `npm run build` to identify dependency or code issues.
- **Lint command is unavailable:** Linting is not configured as an npm script in the current project.
