// server/routes/profile.js
// Aggregated profile endpoint: returns the calling user together with
// their enrolled courses and archived jobs in one round-trip.

import { Router } from "express";
import db from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, (req, res) => {
  const user = db.prepare(
    `SELECT id, name, email, role, interest, created_at AS createdAt
       FROM users WHERE id = ?`
  ).get(req.user.id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  const enrollments = db.prepare(
    `SELECT id, course_title AS courseTitle, created_at AS enrolledAt
       FROM enrollments
      WHERE user_id = ?
      ORDER BY datetime(created_at) DESC`
  ).all(req.user.id);

  const archivedJobs = db.prepare(
    `SELECT j.id, j.title, j.company, j.location, j.type, j.experience,
            j.description, j.apply_url AS applyUrl,
            j.created_at AS createdAt,
            a.created_at AS archivedAt
       FROM archived_jobs a
       JOIN jobs j ON j.id = a.job_id
      WHERE a.user_id = ?
      ORDER BY datetime(a.created_at) DESC`
  ).all(req.user.id);

  res.json({
    profile: {
      ...user,
      enrollments,
      archivedJobs
    }
  });
});

export default router;
