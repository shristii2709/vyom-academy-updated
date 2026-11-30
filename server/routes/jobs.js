// server/routes/jobs.js
// Job board routes: list, create, archive, unarchive, list archived.

import { Router } from "express";
import db from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// GET /api/jobs  — public list of all posted jobs
router.get("/", (_req, res) => {
  const rows = db.prepare(
    `SELECT id, title, company, location, type, experience,
            description, apply_url AS applyUrl, created_at AS createdAt
       FROM jobs
      ORDER BY datetime(created_at) DESC`
  ).all();
  res.json({ jobs: rows });
});

// POST /api/jobs  — create a job (any visitor can post, matching the
// current frontend "Post a Job" flow)
router.post("/", (req, res) => {
  const {
    title, company, location, type, experience,
    description, applyUrl
  } = req.body || {};

  if (!title || !company) {
    return res.status(400).json({ error: "title and company are required" });
  }

  const info = db.prepare(
    `INSERT INTO jobs
       (title, company, location, type, experience, description, apply_url, posted_by_user_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    title.trim(),
    company.trim(),
    (location || "").trim(),
    (type || "Full-time").trim(),
    (experience || "").trim(),
    (description || "").trim(),
    (applyUrl || "").trim(),
    req.user ? req.user.id : null
  );

  const job = db.prepare(
    `SELECT id, title, company, location, type, experience,
            description, apply_url AS applyUrl, created_at AS createdAt
       FROM jobs WHERE id = ?`
  ).get(info.lastInsertRowid);

  res.status(201).json({ job });
});

// POST /api/jobs/:id/archive  — archive a job for the calling user
router.post("/:id/archive", requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const job = db.prepare("SELECT id FROM jobs WHERE id = ?").get(id);
  if (!job) {
    return res.status(404).json({ error: "Job not found" });
  }

  try {
    db.prepare(
      "INSERT INTO archived_jobs (user_id, job_id) VALUES (?, ?)"
    ).run(req.user.id, id);
  } catch (err) {
    if (err && err.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.json({ archived: true, alreadyArchived: true });
    }
    throw err;
  }
  res.status(201).json({ archived: true });
});

// DELETE /api/jobs/:id/archive  — un-archive a job for the calling user
router.delete("/:id/archive", requireAuth, (req, res) => {
  const id = Number(req.params.id);
  db.prepare(
    "DELETE FROM archived_jobs WHERE user_id = ? AND job_id = ?"
  ).run(req.user.id, id);
  res.json({ ok: true });
});

// GET /api/jobs/archived  — list the calling user's archived jobs
router.get("/archived", requireAuth, (req, res) => {
  const rows = db.prepare(
    `SELECT j.id, j.title, j.company, j.location, j.type, j.experience,
            j.description, j.apply_url AS applyUrl,
            j.created_at AS createdAt,
            a.created_at AS archivedAt
       FROM archived_jobs a
       JOIN jobs j ON j.id = a.job_id
      WHERE a.user_id = ?
      ORDER BY datetime(a.created_at) DESC`
  ).all(req.user.id);
  res.json({ jobs: rows });
});

export default router;
