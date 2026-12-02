// server/index.js
// Vyom Academy backend — Express + SQLite.
// Serves the JSON API under /api/* and (when built) serves the Vite
// production build from ../dist so the whole thing can run as one process.

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { existsSync } from "fs";

import authRoutes from "./routes/auth.js";
import enrollmentRoutes from "./routes/enrollments.js";
import jobRoutes from "./routes/jobs.js";
import profileRoutes from "./routes/profile.js";
import callbackRoutes from "./routes/callbacks.js";
import counsellorRoutes from "./routes/counsellor.js"; // <-- NEW

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PORT = process.env.PORT || 4000;
const app = express();

// Trust the proxy when running behind one (e.g. the preview environment),
// so secure cookies / X-Forwarded-* headers work correctly.
app.set("trust proxy", 1);

app.use(
  cors({
    origin: true, // reflect request origin so credentials work from any host
    credentials: true
  })
);
app.use(express.json());
app.use(cookieParser());

// --- API routes -------------------------------------------------------------
app.use("/api/auth", authRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/callbacks", callbackRoutes);
app.use("/api/counsellor", counsellorRoutes); // <-- NEW

// Health check
app.get("/api/health", (_req, res) => res.json({ ok: true, ts: Date.now() }));

// --- Serve the Vite build (production) --------------------------------------
// When the frontend has been built with `npm run build` (output in ../dist),
// serve it from the same origin so cookies + same-origin API calls work
// without any proxy. Vite's base path is "/vyom-academy/", so the built
// index.html references assets as "/vyom-academy/assets/...". The dist
// folder itself is flat (assets/ at the root), so we mount the static
// middleware at the base path to make those URLs resolve correctly.
const distDir = join(__dirname, "..", "dist");
const BASE_PATH = "/vyom-academy-updated";
if (existsSync(distDir)) {
  // Serve built assets (JS, CSS, images) under the base path so that
  // /vyom-academy/assets/index-XXX.js -> dist/assets/index-XXX.js
  app.use(BASE_PATH, express.static(distDir));

  // Also serve at root for any stray root-level requests (favicon etc.)
  app.use(express.static(distDir));

  // SPA fallback: any non-/api GET under the base path returns index.html
  // so client-side routing works on refresh of /profile etc.
  const indexFile = join(distDir, "index.html");
  app.get(`${BASE_PATH}/*`, (_req, res) => {
    if (existsSync(indexFile)) return res.sendFile(indexFile);
    res.status(404).send("Not found");
  });

  // Redirect bare root to the base path for convenience.
  app.get("/", (_req, res) => res.redirect(BASE_PATH + "/"));
}

// Central error handler — keep last
app.use((err, _req, res, _next) => {
  console.error("[server] unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`[vyom-academy] API listening on http://localhost:${PORT}`);
  if (existsSync(distDir)) {
    console.log(`[vyom-academy] serving frontend build from ${distDir}`);
  } else {
    console.log(
      `[vyom-academy] no dist/ found — run "npm run build" in the project root to serve the frontend from this server, or run "npm run dev" separately.`
    );
  }
});