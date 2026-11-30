// server/routes/auth.js
// Authentication routes: register, login, logout, me.

import { Router } from "express";
import bcrypt from "bcryptjs";
import db from "../db.js";
import { signToken, requireAuth } from "../middleware/auth.js";

const router = Router();

const COOKIE_OPTS = {
  httpOnly: true,
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  path: "/"
};

// POST /api/auth/register
// Body: { name, email, password, role, interest? }
router.post("/register", (req, res) => {
  const { name, email, password, role, interest } = req.body || {};

  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  if (role !== "Student" && role !== "Trainer") {
    return res.status(400).json({ error: "Invalid role" });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters" });
  }

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email.toLowerCase());
  if (existing) {
    return res.status(409).json({ error: "An account with that email already exists" });
  }

  const hash = bcrypt.hashSync(password, 10);
  const info = db.prepare(
    `INSERT INTO users (name, email, password_hash, role, interest)
     VALUES (?, ?, ?, ?, ?)`
  ).run(name.trim(), email.toLowerCase().trim(), hash, role, (interest || "").trim());

  const user = {
    id: info.lastInsertRowid,
    name: name.trim(),
    email: email.toLowerCase().trim(),
    role,
    interest: (interest || "").trim()
  };

  const token = signToken(user);
  res.cookie("token", token, COOKIE_OPTS);
  res.status(201).json({ user });
});

// POST /api/auth/login
// Body: { email, password }
router.post("/login", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const row = db.prepare("SELECT * FROM users WHERE email = ?").get(email.toLowerCase().trim());
  if (!row) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  if (!bcrypt.compareSync(password, row.password_hash)) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const user = {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    interest: row.interest
  };

  const token = signToken(user);
  res.cookie("token", token, COOKIE_OPTS);
  res.json({ user });
});

// POST /api/auth/logout
router.post("/logout", (_req, res) => {
  res.clearCookie("token", { path: "/" });
  res.json({ ok: true });
});

// GET /api/auth/me  — returns the currently logged-in user (or 401)
router.get("/me", requireAuth, (req, res) => {
  const row = db.prepare(
    "SELECT id, name, email, role, interest, created_at FROM users WHERE id = ?"
  ).get(req.user.id);

  if (!row) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json({ user: row });
});

export default router;
