# ApplyTrack

ApplyTrack is a job application management system built as a MERN-stack technical assessment project.

## Project structure

- `client/` — React application powered by Vite
- `server/` — Express API using ES modules
- `docs/` — project documentation, including the AI-assisted development log

## Getting started

Install dependencies from the repository root:

```sh
npm install --prefix server
npm install --prefix client
```

Start the API in development mode:

```sh
npm run dev --prefix server
```

The API listens on port `5000` by default. Its `GET /api/health` endpoint returns a JSON health response.

Start the frontend development server:

```sh
npm run dev --prefix client
```

Create a production frontend build with:

```sh
npm run build --prefix client
```

The server can be started in production mode with `npm start --prefix server`.

## Scope

This initial foundation does not yet include authentication, database integration, or job application features. Configure local environment values in `.env`; `.env.example` files may be committed as templates.

See [docs/CODE0_USAGE.md](docs/CODE0_USAGE.md) for a record of AI-assisted development activities.
