# KrishiHaat Backend

KrishiHaat is an API for a harvest marketplace. It serves the web client with public harvest-batch listings and authenticated user, operator, and admin workflows for accounts, orders, payments, and harvest management.

## 1. Service Overview & Core Features

### Responsibilities

- Provide public batch discovery and batch details.
- Authenticate accounts and maintain browser sessions with Better Auth.
- Enforce role-based access for users, operators, and admins.
- Manage operator profiles, harvest batches, and batch status.
- Support buyer orders and order payments.
- Provide payment history and admin transaction views.
- Offer an authenticated harvest assistant backed by Gemini.

### Roles and authentication

Better Auth handles email/password authentication and stores its auth data in MongoDB. Authenticated requests use the session cookie; cross-origin requests must allow credentials.

| Role | Main capabilities |
| --- | --- |
| `user` | View and update a buyer profile, view orders and payments, and create/pay for orders. |
| `operator` | Manage an operator profile and batches. Creating batches requires the operator account to be verified. |
| `admin` | View dashboard data and manage crops, users, operator verification, batches, and transactions. |

New accounts are assigned the `user` or `operator` role during registration. Admin access is restricted to accounts whose role is set to `admin`; the registration hook does not allow assigning that role. Authorization checks are performed by backend middleware and route handlers.

### Data flow

The Express application connects to MongoDB at startup. Mongoose-backed application models and Better Auth's MongoDB adapter use the configured database. The web client sends requests to the API; protected requests include the Better Auth session cookie. Route middleware authenticates the session and checks the account role before invoking feature controllers and services.

## 2. Tech Stack & Architecture

- **Runtime:** Node.js `>=22.12.0` (CommonJS)
- **HTTP API:** Express 5
- **Database:** MongoDB, accessed through Mongoose and the MongoDB driver
- **Authentication:** Better Auth with the MongoDB adapter
- **Cross-origin requests:** CORS with credentials enabled for the configured client origin
- **AI assistant:** Gemini API, accessed by the assistant service

### Folder layout

```text
src/
  app.js                 Express app, CORS, auth handler, route mounting, errors
  server.js              Environment loading, database connection, HTTP startup
  config/
    auth.js              Better Auth and MongoDB adapter configuration
    db.js                Mongoose connection
  middlewares/           Authentication, role checks, error helpers
  modules/
    admin/               Admin dashboard and management
    ai/                   Harvest assistant
    auth/                 Shared account fields and role definitions
    batches/              Public harvest batch browsing
    operator/             Operator, crop, and batch workflows
    order/                Buyer order and payment actions
    payment/              Buyer payment history
    user/                 Buyer profile, order, and dashboard data
```

Each feature module generally groups its route, controller, service, and model files. The top-level `app.js` mounts feature routers under `/api/v1`.

## 3. Prerequisites & Local Setup

### Prerequisites

- Node.js `>=22.12.0`
- npm
- A MongoDB instance accessible to the backend
- Gemini API credentials and model configuration to use the assistant

### Install and run

From the `backend` directory:

```sh
npm install
```

Create a local `.env` file and set the variables described below. Start MongoDB separately using your local MongoDB installation; no database startup script is defined in this project.

Run the development server with automatic Node watch mode:

```sh
npm run dev
```

Run the regular server process with:

```sh
npm start
```

The server uses `PORT` when set and otherwise listens on port `5000`. It connects to MongoDB before accepting requests.

## 4. Environment Variables

The values below are placeholders only. Set real credentials in your local environment or secret manager, and do not commit them.

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string used by Mongoose and Better Auth. Use a private, valid connection string in your environment; example value: `<your-mongodb-connection-string>`. |
| `BETTER_AUTH_SECRET` | Yes | Secret used by Better Auth to secure authentication. Set a strong private value; example: `<generate-a-long-random-secret>`. |
| `BETTER_AUTH_URL` | Yes | Base URL used by the Better Auth server configuration. Set it to the backend origin in the environment where the service runs; example: `<your-backend-origin>`. |
| `CLIENT_URL` | Yes | Allowed frontend origin for CORS and Better Auth trusted-origin checks; example: `<your-frontend-origin>`. |
| `PORT` | No | HTTP listening port. Defaults to `5000`. |
| `GEMINI_API_KEY` | For assistant | API key used for Gemini requests. Keep it private; example: `<your-gemini-api-key>`. |
| `GEMINI_MODEL` | For assistant | Primary Gemini model name. |
| `GEMINI_FALLBACK_MODEL` | No | Optional fallback model name; the assistant service has a code-defined fallback if this is unset. |
| `NODE_ENV` | No | When set to `production`, Better Auth configures secure cross-site cookies. |

The application loads `.env` from the backend working directory in `src/server.js`. The frontend must send credentials for authenticated cross-origin requests, and `CLIENT_URL` must match the browser's frontend origin.

## 5. API Reference, Scripts & Troubleshooting

All application API paths below are mounted under `/api/v1`. “Session” means a valid Better Auth session cookie. The API does not define a single uniform response envelope across all modules; check the relevant operation for its response fields. Request-body schemas not explicit in the route/controller implementation are marked `TODO`.

### Authentication and service routes

| Method | Path | Auth requirement | Purpose |
| --- | --- | --- | --- |
| `ALL` | `/api/auth/*` | Better Auth flow | Pass requests to the Better Auth handler. Supported operations and request details: TODO. |
| `GET` | `/` | None | Basic service response indicating that the API is running. |

### Harvest batches

| Method | Path | Auth requirement | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/batches/open` | None | Get open harvest batches. Accepts an optional `limit` query parameter; defaults to `6` when it is not a positive number. |
| `GET` | `/api/v1/batches` | None | List and search/filter/sort/paginate harvest batches. Exact query parameters: TODO. |
| `GET` | `/api/v1/batches/:id` | None | Get batch details by MongoDB ObjectId. |

### Buyer account

| Method | Path | Auth requirement | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/user/stats` | Session, `user` role | Get buyer dashboard statistics. |
| `GET` | `/api/v1/user/orders` | Session, `user` role | Get the buyer's orders. Optional query: `status`. |
| `GET` | `/api/v1/user/payments` | Session, `user` role | Get the buyer's payment data. |
| `GET` | `/api/v1/user/profile` | Session, `user` role | Get the buyer profile. |
| `PATCH` | `/api/v1/user/profile` | Session, `user` role | Update the buyer profile. Request body: TODO. |

### Operator

| Method | Path | Auth requirement | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/operator/profile` | Session, `operator` role | Get the operator profile. |
| `PATCH` | `/api/v1/operator/profile` | Session, `operator` role | Update the operator profile. Request body: TODO. |
| `GET` | `/api/v1/operator/crops` | Session, `operator` role | Get crop options for operator workflows. |
| `GET` | `/api/v1/operator/me` | Session, `operator` role | Get the current operator's account details. |
| `GET` | `/api/v1/operator/stats` | Session, `operator` role | Get operator dashboard statistics. |
| `GET` | `/api/v1/operator/batches` | Session, `operator` role | List the operator's batches. |
| `POST` | `/api/v1/operator/batches` | Session, verified `operator` | Create a harvest batch. Request body: TODO. |
| `PATCH` | `/api/v1/operator/batches/:id` | Session, `operator` role | Update a batch. Request body: TODO. |
| `DELETE` | `/api/v1/operator/batches/:id` | Session, `operator` role | Delete a batch. |
| `PATCH` | `/api/v1/operator/batches/:id/status` | Session, `operator` role | Update a batch's status. Request body: TODO. |
| `GET` | `/api/v1/operator/batches/:id/orders` | Session, `operator` role | Get orders associated with a batch. |

### Admin

Every `/api/v1/admin` route requires a session and the `admin` role.

| Method | Path | Auth requirement | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/v1/admin/profile` | Admin | Get the admin profile. |
| `PATCH` | `/api/v1/admin/profile` | Admin | Update the admin profile. Request body: TODO. |
| `GET` | `/api/v1/admin/stats` | Admin | Get admin dashboard statistics. |
| `GET` | `/api/v1/admin/crops` | Admin | List crops. |
| `POST` | `/api/v1/admin/crops` | Admin | Create a crop. Request body: TODO. |
| `PATCH` | `/api/v1/admin/crops/:id` | Admin | Update a crop. Request body: TODO. |
| `DELETE` | `/api/v1/admin/crops/:id` | Admin | Delete a crop. |
| `GET` | `/api/v1/admin/users` | Admin | List users. Optional query: `role`. |
| `PATCH` | `/api/v1/admin/users/:id/verify` | Admin | Update an operator's verification status. Request body: TODO. |
| `GET` | `/api/v1/admin/batches` | Admin | List batches. |
| `GET` | `/api/v1/admin/transactions` | Admin | List transaction data. |

### Orders, payments, and assistant

| Method | Path | Auth requirement | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/v1/orders` | Session, buyer (`user`) | Create an order. Request body: TODO. |
| `POST` | `/api/v1/orders/:orderId/pay` | Session, buyer (`user`) | Pay for an order. |
| `GET` | `/api/v1/payments/my` | Session, buyer (`user`) | Get the current buyer's payments. Query parameters: TODO. |
| `POST` | `/api/v1/ai/assistant` | Session | Ask the harvest assistant. Send a `messages` array; up to the latest nine entries are considered, and each `content` must be a non-empty string no longer than 4000 characters. Exact message schema: TODO. |

### Request and response notes

- Protected API calls need the session cookie established by Better Auth. For browser requests from another origin, send credentials and configure CORS with the exact client origin.
- Public batch list responses include pagination and filter metadata alongside `data`; the open-batch response includes `count` and `data`.
- Order creation returns the created order in `data`. Other operation-specific response details: TODO.
- Authentication and role failures use authorization responses; exact error body varies by route.
- Do not assume the same error envelope across all modules. Some handlers return `message`, some include `success`, and the application-level handler returns an `error` object.

### npm scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run `src/server.js` with Node watch mode. |
| `npm start` | Run `src/server.js`. |
| `npm test` | Run Node's built-in test runner. No backend test files are currently present. |

### Troubleshooting

| Symptom | Checks |
| --- | --- |
| Server exits during startup | Confirm `MONGODB_URI` is set and MongoDB is reachable. The server connects to the database before listening. |
| Browser requests fail CORS checks | Set `CLIENT_URL` to the exact frontend origin and send requests with credentials enabled. |
| Protected API returns `Unauthorized access` | Sign in again and confirm the session cookie is present on the API request. Verify the frontend sends credentials and that `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, and `CLIENT_URL` are configured consistently for the running environment. |
| Protected API reports a role restriction | Confirm the signed-in account has the role required by the route. Batch creation also requires a verified operator account. |
| Assistant request fails | Confirm `GEMINI_API_KEY` and `GEMINI_MODEL` are configured and the request contains valid messages. |
