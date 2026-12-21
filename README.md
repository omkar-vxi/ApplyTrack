# ApplyTrack

ApplyTrack is a single-user, local job application manager built with the MERN stack. Track opportunities, application stages, notes, and interviews from a responsive dashboard. Authentication is intentionally not included; this version is intended for one user's local machine.

## Features

- Create, view, update, search, filter, sort, and delete job applications.
- Track company, role, location, job type, status, application date, interview date, job link, and notes.
- View application totals, status distribution, and upcoming interviews from saved backend data.
- Validate API inputs and return consistent JSON errors.

## Architecture

- `client/` — React 18 and Vite dashboard, reusable components, Recharts visualization, and Axios API client.
- `server/` — Node.js ES-module Express API, Mongoose model and database connection, controllers, routes, and validation/error middleware.
- `docs/CODE0_USAGE.md` — factual AI-assisted development activity log and verification notes.

## Requirements

- Node.js 20 or newer (the backend uses native `node --watch` in development).
- A locally available MongoDB instance.

## Install

From the repository root:

```sh
npm install --prefix server
npm install --prefix client
```

## Configure environment

Create `server/.env` from `server/.env.example` if you do not already have a local environment file. Set `MONGODB_URI` to your own local MongoDB connection string and optionally set `PORT` (defaults to `5000`). Keep credentials private; `.env` files are ignored by Git.

The client uses `VITE_API_URL` from `client/.env` when set. It defaults to `http://localhost:5000/api`, which works with the default server port. `client/.env.example` contains only the local API URL example.

## Run locally

With MongoDB running and the server environment configured, start the API:

```sh
npm run dev --prefix server
```

In another terminal, start the Vite development server:

```sh
npm run dev --prefix client
```

Open the local URL printed by Vite (by default `http://localhost:5173`). The API health check is available at `http://localhost:5000/api/health`.

For production, build the client with `npm run build --prefix client` and start the API with `npm start --prefix server`.

## API

All application endpoints are under `/api/applications`:

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/applications` | List applications; supports `search`, `status`, `sortBy`, and `sortOrder` |
| GET | `/api/applications/stats` | Application status totals and upcoming interviews |
| GET | `/api/applications/:id` | Retrieve one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

Supported `status` values are `Applied`, `Assessment`, `Interview`, `Offer`, and `Rejected`. Supported sort fields are `applicationDate`, `createdAt`, `companyName`, and `jobRole`; `sortOrder` is `asc` or `desc`.

## Automated checks

Run the backend HTTP tests and frontend production build from the repository root:

```sh
npm test --prefix server
npm run build --prefix client
```

Backend API tests use an injected in-memory model, so they do not connect to MongoDB or read, alter, or delete database records. They verify route and response behavior, not a live MongoDB integration. See the AI activity log for the results observed during implementation and for independent verification status.

## Limitations

- This is a local, single-user application without authentication or multi-user access controls. Do not expose the API to an untrusted network.
- A running MongoDB instance and a valid private `MONGODB_URI` are required for persisted application data.
- Automated CRUD tests use a mock model; live MongoDB persistence and manual browser workflows require independent verification.
- No deployment or external paid service is configured.
