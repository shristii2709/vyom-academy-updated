# Vyom Academy — Backend, Database & Profile

This adds a real backend (Express + SQLite), a persistent database, and a
separate **Profile** page for logged-in users on top of the existing
Vite + React frontend. The existing pages are visually unchanged — the only
frontend edits are wiring the auth modal to the real backend, swapping the
header buttons when signed in, and adding an **Archive** button to job cards.

## What was added

### Backend (`server/`)
- **Express** API server on port `4000`
- **SQLite** database at `data/vyom.db` (auto-created on first run)
- **bcryptjs** password hashing
- **JWT** auth stored in an `httpOnly` cookie (7-day expiry)

| Method | Route                          | Auth    | Purpose                                  |
|--------|--------------------------------|---------|------------------------------------------|
| POST   | `/api/auth/register`           | —       | Create a Student or Trainer account      |
| POST   | `/api/auth/login`              | —       | Sign in                                  |
| POST   | `/api/auth/logout`             | —       | Clear the cookie                         |
| GET    | `/api/auth/me`                 | required| Current user                             |
| GET    | `/api/enrollments`             | required| List the user's enrolled courses         |
| POST   | `/api/enrollments`             | required| Enroll in a course (idempotent)          |
| DELETE | `/api/enrollments/:courseTitle`| required| Un-enroll                                |
| GET    | `/api/jobs`                    | —       | List all posted jobs                     |
| POST   | `/api/jobs`                    | —       | Post a job                               |
| POST   | `/api/jobs/:id/archive`        | required| Archive a job to the user's profile      |
| DELETE | `/api/jobs/:id/archive`        | required| Un-archive                               |
| GET    | `/api/jobs/archived`           | required| List the user's archived jobs            |
| GET    | `/api/profile`                 | required| User + enrollments + archived jobs (one call) |

### Database schema
- `users` — id, name, email (unique), password_hash, role, interest, created_at
- `enrollments` — user_id, course_title (unique per user)
- `jobs` — title, company, location, type, experience, description, apply_url, created_at
- `archived_jobs` — user_id, job_id (unique per user)

### Frontend additions
- `src/lib/api.ts` — typed fetch wrapper for the API
- `src/lib/auth.tsx` — `AuthProvider` + `useAuth()` hook (restores session from cookie on load)
- `src/pages/ProfilePage.tsx` — the new profile route at `/profile`

### Frontend edits (surgical, layout unchanged)
- `src/main.tsx` — wraps the app in `AuthProvider` + `BrowserRouter` (basename `/vyom-academy/`), adds the `/profile` route
- `src/App.tsx`:
  - **AuthModal** — calls the real `register`/`login` endpoints, shows success/error states, auto-enrolls a student in their selected course on sign-up
  - **Header** — when signed in, shows the user's first name + **My Profile** + **Sign out** instead of the login buttons (desktop and mobile)
  - **JobBoard** — loads jobs from the API, posts via the API, shows an **Archive** button on each card when signed in
  - **Enroll button** — when signed in, saves the enrollment to the backend and shows a toast; when signed out, opens the auth modal as before
- `vite.config.js` — dev proxy: `/api` → `http://localhost:4000`

## How to run

### Development (hot reload on both frontend and backend)
```bash
npm install            # frontend deps (already done)
cd server && npm install && cd ..   # backend deps (already done)
npm run dev:full       # starts Vite (5173) + Express (4000) together
```
Open **http://localhost:5173/vyom-academy/**

### Production (single server)
```bash
npm run build          # builds the frontend into dist/
npm start              # builds (if needed) + starts the Express server
```
Open **http://localhost:4000/vyom-academy/** — the Express server serves
both the API and the built frontend, so cookies and same-origin requests
work without any proxy.

## How the flows work

### Sign up
1. Click **Enroll Now** (or **Student Login** → **Create Account**)
2. Fill in name, email, password, course interest, accept terms
3. On submit → `POST /api/auth/register` → cookie set → if the interest is
   one of the 3 real courses (AI / GenAI / ML), auto-enrolls them
4. Header swaps to **My Profile** + **Sign out**

### Enroll in a course (when signed in)
1. **Programs** → **Learn More** on a pathway → **Enroll in X**
2. `POST /api/enrollments` → success toast → course appears in profile

### Archive a job (when signed in)
1. **Jobs & Careers** → **Archive** on any job card
2. `POST /api/jobs/:id/archive` → button flips to **Archived** → job
   appears in profile under **Archived Jobs**

### View profile
1. Click **My Profile** in the header (or visit `/profile`)
2. `GET /api/profile` returns user + enrollments + archived jobs in one call
3. **Unarchive** / **Remove from my courses** buttons call the DELETE routes

## Environment variables
| Variable      | Default                              | Notes                        |
|---------------|--------------------------------------|------------------------------|
| `PORT`        | `4000`                               | Express listen port          |
| `JWT_SECRET`  | `vyom-academy-dev-secret-change-me`  | Override in production       |

## Deployment notes
- The `data/` folder holds the SQLite file — make sure it's writable and
  persisted across deploys (or move to Postgres/MySQL by swapping
  `server/db.js`).
- Set `JWT_SECRET` to a strong random value in production.
- `npm start` builds and serves from one process, so a single dyno/container
  is enough.
