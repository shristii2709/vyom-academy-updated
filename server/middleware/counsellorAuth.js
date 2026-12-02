// server/middleware/counsellorAuth.js
// Separate login session for counsellors (own cookie: "counsellor_token"),
// so a student/trainer token can never open the counsellor dashboard.

import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "vyom-academy-dev-secret-change-me";

export const COUNSELLOR_COOKIE = "counsellor_token";

export function signCounsellorToken(c) {
  return jwt.sign(
    { cid: c.id, name: c.name, email: c.email, role: "Counsellor" },
    SECRET,
    { expiresIn: "7d" }
  );
}

export function requireCounsellor(req, res, next) {
  const token = req.cookies && req.cookies[COUNSELLOR_COOKIE];
  if (!token) return res.status(401).json({ error: "Not signed in" });
  try {
    const p = jwt.verify(token, SECRET);
    if (p.role !== "Counsellor") throw new Error("wrong role");
    req.counsellor = { id: p.cid, name: p.name, email: p.email };
    next();
  } catch {
    return res.status(401).json({ error: "Session expired. Please sign in again." });
  }
}