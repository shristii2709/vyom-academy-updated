// server/routes/enrollments.js
// Course enrollment routes.
// A "course" here is one of the 3 programs shown on the frontend
// (Artificial Intelligence, Generative AI, Machine Learning) plus
// any other free-text course title a user enrolled in via the modal.

import { Router } from "express";
import db from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// GET /api/enrollments  — list the calling user's enrollments
router.get("/", requireAuth, (req, res) => {
  const rows = db.prepare(
    `SELECT id, course_title, created_at
       FROM enrollments
      WHERE user_id = ?
      ORDER BY datetime(created_at) DESC`
  ).all(req.user.id);
  res.json({ enrollments: rows });
});

// POST /api/enrollments  — enroll the calling user in a course
// Body: { courseTitle }
router.post("/", requireAuth, (req, res) => {
  const { courseTitle } = req.body || {};
  if (!courseTitle || !courseTitle.trim()) {
    return res.status(400).json({ error: "courseTitle is required" });
  }
  const title = courseTitle.trim();

  try {
    db.prepare(
      "INSERT INTO enrollments (user_id, course_title) VALUES (?, ?)"
    ).run(req.user.id, title);
  } catch (err) {
    if (err && err.code === "SQLITE_CONSTRAINT_UNIQUE") {
      // already enrolled — treat as success (idempotent)
      return res.json({
        enrolled: true,
        courseTitle: title,
        alreadyEnrolled: true
      });
    }
    throw err;
  }

  res.status(201).json({ enrolled: true, courseTitle: title });
});

// DELETE /api/enrollments/:courseTitle  — un-enroll from a course
router.delete("/:courseTitle", requireAuth, (req, res) => {
  const title = decodeURIComponent(req.params.courseTitle);
  db.prepare(
    "DELETE FROM enrollments WHERE user_id = ? AND course_title = ?"
  ).run(req.user.id, title);
  res.json({ ok: true });
});

export default router;
