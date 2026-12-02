// server/routes/counsellor.js
// Counsellor accounts + the call-request dashboard API.
//
//  POST  /api/counsellor/register   { name, email, password, secretKey }
//  POST  /api/counsellor/login      { email, password }
//  POST  /api/counsellor/logout
//  GET   /api/counsellor/me
//  GET   /api/counsellor/requests
//  PATCH /api/counsellor/requests/:id   { status?, notes?, followUpDate? }
//
// The company secret key comes from the COUNSELLOR_SECRET environment
// variable (never put it in the code or on GitHub). If it is not set,
// nobody can register.

import { Router } from "express";
import bcrypt from "bcryptjs";
import { timingSafeEqual } from "crypto";
import db from "../db.js";
import {
  COUNSELLOR_COOKIE,
  requireCounsellor,
  signCounsellorToken
} from "../middleware/counsellorAuth.js";

const router = Router();

const COOKIE_OPTS = {
  httpOnly: true,
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/"
};

const STATUSES = ["New", "Called", "Call Again", "Ask Feedback", "Closed"];
const clip = (v, max) => String(v ?? "").trim().slice(0, max);

// --- tiny brute-force guard: 10 attempts / 15 min / IP on register + login ---
const attempts = new Map();
function limit(req, res, next) {
  const now = Date.now();
  const rec = attempts.get(req.ip);
  if (!rec || now - rec.start > 15 * 60 * 1000) {
    attempts.set(req.ip, { start: now, count: 1 });
    return next();
  }
  rec.count += 1;
  if (rec.count > 10) {
    return res
      .status(429)
      .json({ error: "Too many attempts. Please try again in 15 minutes." });
  }
  next();
}

function secretMatches(given) {
  const secret = process.env.COUNSELLOR_SECRET;
  if (!secret) return false;
  const a = Buffer.from(String(given ?? ""));
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

const publicCounsellor = (c) => ({ id: c.id, name: c.name, email: c.email });

router.post("/register", limit, (req, res) => {
  if (!process.env.COUNSELLOR_SECRET) {
    return res
      .status(403)
      .json({ error: "Counsellor sign-up is not enabled on this server" });
  }
  const name = clip(req.body?.name, 100);
  const email = clip(req.body?.email, 150).toLowerCase();
  const password = String(req.body?.password ?? "");

  if (!secretMatches(req.body?.secretKey)) {
    return res.status(403).json({ error: "Invalid company secret key" });
  }
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Please enter a valid email address" });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters" });
  }
  if (db.prepare("SELECT id FROM counsellors WHERE email = ?").get(email)) {
    return res.status(409).json({ error: "A counsellor with that email already exists" });
  }

  const info = db
    .prepare("INSERT INTO counsellors (name, email, password_hash) VALUES (?, ?, ?)")
    .run(name, email, bcrypt.hashSync(password, 10));
  const counsellor = { id: Number(info.lastInsertRowid), name, email };

  res.cookie(COUNSELLOR_COOKIE, signCounsellorToken(counsellor), COOKIE_OPTS);
  res.status(201).json({ counsellor });
});

router.post("/login", limit, (req, res) => {
  const email = clip(req.body?.email, 150).toLowerCase();
  const password = String(req.body?.password ?? "");
  const row = db.prepare("SELECT * FROM counsellors WHERE email = ?").get(email);
  if (!row || !bcrypt.compareSync(password, row.password_hash)) {
    return res.status(401).json({ error: "Incorrect email or password" });
  }
  res.cookie(COUNSELLOR_COOKIE, signCounsellorToken(row), COOKIE_OPTS);
  res.json({ counsellor: publicCounsellor(row) });
});

router.post("/logout", (_req, res) => {
  res.clearCookie(COUNSELLOR_COOKIE, { path: "/" });
  res.json({ ok: true });
});

router.get("/me", requireCounsellor, (req, res) => {
  res.json({ counsellor: req.counsellor });
});

router.get("/requests", requireCounsellor, (_req, res) => {
  const requests = db
    .prepare(
      `SELECT r.*, c.name AS handled_by_name
         FROM callback_requests r
         LEFT JOIN counsellors c ON c.id = r.handled_by
        ORDER BY datetime(r.created_at) DESC`
    )
    .all();
  res.json({ requests });
});

router.patch("/requests/:id", requireCounsellor, (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare("SELECT * FROM callback_requests WHERE id = ?").get(id);
  if (!row) return res.status(404).json({ error: "Request not found" });

  const { status, notes, followUpDate } = req.body || {};
  const next = {
    status: row.status,
    notes: row.notes,
    follow_up_date: row.follow_up_date
  };

  if (status !== undefined) {
    if (!STATUSES.includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }
    next.status = status;
  }
  if (notes !== undefined) next.notes = clip(notes, 2000);
  if (followUpDate !== undefined) {
    const d = clip(followUpDate, 10);
    if (d && !/^\d{4}-\d{2}-\d{2}$/.test(d)) {
      return res.status(400).json({ error: "Invalid follow-up date" });
    }
    next.follow_up_date = d;
  }

  // The counsellor who first acts on a request owns it in "My requests".
  // A request put back to "New" becomes unassigned again.
  const handledBy =
    next.status === "New" ? null : row.handled_by ?? req.counsellor.id;

  db.prepare(
    `UPDATE callback_requests
        SET status = ?, notes = ?, follow_up_date = ?, handled_by = ?,
            updated_at = datetime('now')
      WHERE id = ?`
  ).run(next.status, next.notes, next.follow_up_date, handledBy, id);

  res.json({ ok: true });
});

export default router;