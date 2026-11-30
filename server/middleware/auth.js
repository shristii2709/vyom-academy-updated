// server/middleware/auth.js
// JWT verification middleware.
// Reads the token from the "token" httpOnly cookie OR the
// Authorization: Bearer <token> header, verifies it, and attaches
// req.user = { id, name, email, role } on success.

import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "vyom-academy-dev-secret-change-me";

export function signToken(user) {
  return jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    SECRET,
    { expiresIn: "7d" }
  );
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  const bearer = header && header.startsWith("Bearer ") ? header.slice(7) : null;
  const cookieToken = req.cookies && req.cookies.token ? req.cookies.token : null;
  const token = bearer || cookieToken;

  if (!token) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  try {
    const payload = jwt.verify(token, SECRET);
    req.user = {
      id: payload.id,
      name: payload.name,
      email: payload.email,
      role: payload.role
    };
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired session" });
  }
}

// Optional auth: attaches req.user if a valid token is present, but
// does NOT reject the request when absent. Used for endpoints that
// behave differently for logged-in vs anonymous users (e.g. job list).
export function optionalAuth(req, _res, next) {
  const header = req.headers.authorization;
  const bearer = header && header.startsWith("Bearer ") ? header.slice(7) : null;
  const cookieToken = req.cookies && req.cookies.token ? req.cookies.token : null;
  const token = bearer || cookieToken;

  if (token) {
    try {
      const payload = jwt.verify(token, SECRET);
      req.user = {
        id: payload.id,
        name: payload.name,
        email: payload.email,
        role: payload.role
      };
    } catch (_err) {
      // ignore — treat as anonymous
    }
  }
  next();
}
