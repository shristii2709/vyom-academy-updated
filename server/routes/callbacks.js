// server/routes/callbacks.js
// "Request a call from our counsellor" form.
//  - POST /api/callbacks        public (logged-in users get linked via user_id)
//  - GET  /api/callbacks        counsellor only  (header: x-counsellor-key)
//  - PATCH /api/callbacks/:id   counsellor only  body: { status }
// Set COUNSELLOR_KEY in the server environment to enable the counsellor routes.

import { Router } from "express";
import db from "../db.js";
import { optionalAuth } from "../middleware/auth.js";

const router = Router();

const clip = (v, max) => String(v ?? "").trim().slice(0, max);

router.post("/", optionalAuth, (req, res) => {
  const body = req.body || {};
  const name = clip(body.name, 100);
  const phone = clip(body.phone, 20);
  const email = clip(body.email, 150).toLowerCase();

  if (!name) return res.status(400).json({ error: "Please enter your name" });
  if (!/^[+\d][\d\s-]{6,18}$/.test(phone)) {
    return res.status(400).json({ error: "Please enter a valid phone number" });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Please enter a valid email address" });
  }

  const info = db
    .prepare(
      `INSERT INTO callback_requests
         (user_id, name, phone, email, program, preferred_time, message)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      req.user ? req.user.id : null,
      name,
      phone,
      email,
      clip(body.program, 100),
      clip(body.preferredTime, 60),
      clip(body.message, 1000)
    );

  res.status(201).json({ ok: true, id: Number(info.lastInsertRowid) });
});

export default router;