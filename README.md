# TaskFlow — Full-Stack Project & Client Tracker

TaskFlow is a full-stack project dashboard built with **Next.js App Router, TypeScript, Tailwind CSS, MongoDB, and Mongoose**. It demonstrates cookie-based authentication, user-scoped REST APIs, project CRUD, and a responsive client-work dashboard.

## Features

- Email and password registration and login with bcrypt password hashing.
- Signed, HTTP-only, same-site session cookies with a seven-day expiry.
- Dashboard cards for total, in-progress, and completed projects.
- Create, edit, and delete projects with client, description, status, priority, and due date.
- Instant client-side search and status filtering; the project listing API also supports `q` and `status` query parameters.
- API ownership checks ensure users can only read or modify their own projects.
- Optional one-click demo login that creates a dedicated demo account and sample projects.

## Tech stack

- Next.js 15 App Router and React 19
- TypeScript, Tailwind CSS, and Lucide icons
- MongoDB Atlas with Mongoose
- Zod request validation, bcryptjs password hashing, and `jose` signed sessions

## Run locally

1. Install Node.js 20.9 or newer and MongoDB Atlas (or a local MongoDB instance).
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env.local` and set `MONGODB_URI` and an `AUTH_SECRET` containing at least 32 characters. Generate a secret with:

   ```bash
   openssl rand -base64 32
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000), create an account, and add your first project.

## Demo login

Demo access is disabled by default. To enable it, set these values in `.env.local`:

```env
DEMO_LOGIN_ENABLED=true
DEMO_USER_EMAIL=taskflow-demo@example.com
NEXT_PUBLIC_DEMO_LOGIN_ENABLED=true
```

The demo endpoint provisions a dedicated demo user and a few example projects on first use. Treat this account as public: its projects are intentionally accessible to anyone using the demo button. Use a reserved email address that is not associated with a real user. To disable public access, set both enable flags to `false`.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string |
| `AUTH_SECRET` | Yes | Secret used to sign session tokens; minimum 32 characters |
| `DEMO_LOGIN_ENABLED` | No | Enables demo account provisioning in the API |
| `DEMO_USER_EMAIL` | When demo is enabled | Dedicated email for the public demo user |
| `NEXT_PUBLIC_DEMO_LOGIN_ENABLED` | No | Shows the demo button in the login form |

## Project API

All project routes require an authenticated session.

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/projects` | List projects; optional `q` searches title/client and `status` filters status |
| `POST` | `/api/projects` | Create a project |
| `PATCH` | `/api/projects/:id` | Update project fields |
| `DELETE` | `/api/projects/:id` | Delete a project |

Authentication routes are `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, and the optional `POST /api/auth/demo`.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

The production build compiles without connecting to MongoDB. Database operations require a configured `MONGODB_URI` at runtime.