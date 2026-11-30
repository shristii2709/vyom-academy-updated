# START HERE — Run Vyom Academy locally in 3 steps

## What's in this folder

```
vyom-academy/
├── src/                    ← Frontend (React + Vite + Tailwind) — fully preserved
│   ├── App.tsx             ← Original site + backend wiring (auth, archive, enroll)
│   ├── main.tsx            ← Router + auth provider
│   ├── pages/ProfilePage.tsx   ← NEW: profile page at /profile
│   └── lib/                ← NEW: API client + auth context
├── server/                 ← NEW: Express + SQLite backend
│   ├── index.js            ← Server entry (port 4000)
│   ├── db.js               ← SQLite database + schema
│   ├── routes/             ← auth, enrollments, jobs, profile endpoints
│   └── middleware/auth.js  ← JWT verification
├── public/                 ← Logos, icons (unchanged)
├── index.html              ← (unchanged)
├── vite.config.js          ← Added dev proxy /api → localhost:4000
├── package.json            ← Added react-router-dom, concurrently, new scripts
└── BACKEND_README.md       ← Full API reference + database schema
```

## Step 1 — Extract

```bash
tar xzf vyom-academy-full-project.tar.gz
cd vyom-academy
```

## Step 2 — Install dependencies (two folders)

```bash
npm install                  # frontend deps
cd server && npm install && cd ..   # backend deps
```

## Step 3 — Run

### Option A: Development (hot reload, two terminals combined)
```bash
npm run dev:full
```
Open → **http://localhost:5173/vyom-academy/**

### Option B: Production (single server)
```bash
npm start
```
Open → **http://localhost:4000/vyom-academy/**

---

## Test it works

1. Click **Enroll Now** (top right) → fill the form → pick "Generative AI" as interest → submit
2. Header now shows **My Profile** + **Sign out** (instead of login buttons)
3. Scroll to **Programs** → **Learn More** on any card → **Enroll in X** → toast appears
4. Scroll to **Jobs & Careers** → click **Archive** on a job → button flips to **Archived**
5. Click **My Profile** in the header → see your enrolled courses + archived jobs
6. Close the browser, reopen → you're still logged in (cookie lasts 7 days)

## If something breaks

- **"Cannot find module"** → you forgot `cd server && npm install`
- **Port 4000 in use** → another process is using it. Kill it or change `PORT=4001` then update `vite.config.js` proxy target
- **White screen** → check browser console (F12). Most likely the backend isn't running; `npm run dev:full` starts both together
- **Registration fails** → make sure the backend started (look for `[vyom-academy] API listening on http://localhost:4000` in terminal)

## Database

SQLite file auto-creates at `data/vyom.db` on first run. To reset: delete that file and restart.

## Deploy

- `npm start` builds + serves from one Express process — one dyno/container is enough
- Set `JWT_SECRET` environment variable to a strong random value in production
- Make sure `data/` is writable and persisted across deploys
