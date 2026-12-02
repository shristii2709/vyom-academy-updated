// server/db.js
// SQLite database setup + schema initialization.
// The DB file lives at ../data/vyom.db (created automatically on first run).

import Database from "better-sqlite3";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { mkdirSync } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dataDir = join(__dirname, "..", "data");
mkdirSync(dataDir, { recursive: true });

const dbPath = join(dataDir, "vyom.db");
const db = new Database(dbPath);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// --- Schema -----------------------------------------------------------------
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  name          TEXT    NOT NULL,
  email         TEXT    NOT NULL UNIQUE,
  password_hash TEXT    NOT NULL,
  role          TEXT    NOT NULL CHECK (role IN ('Student','Trainer')),
  interest      TEXT    NOT NULL DEFAULT '',
  created_at    TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS enrollments (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL,
  course_title TEXT    NOT NULL,
  created_at   TEXT    NOT NULL DEFAULT (datetime('now')),
  UNIQUE (user_id, course_title),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS jobs (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  title             TEXT    NOT NULL,
  company           TEXT    NOT NULL,
  location          TEXT    NOT NULL DEFAULT '',
  type              TEXT    NOT NULL DEFAULT 'Full-time',
  experience        TEXT    NOT NULL DEFAULT '',
  description       TEXT    NOT NULL DEFAULT '',
  apply_url         TEXT    NOT NULL DEFAULT '',
  posted_by_user_id INTEGER,
  created_at        TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS counsellors (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  name          TEXT    NOT NULL,
  email         TEXT    NOT NULL UNIQUE,
  password_hash TEXT    NOT NULL,
  created_at    TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS callback_requests (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id        INTEGER,
  name           TEXT    NOT NULL,
  phone          TEXT    NOT NULL,
  email          TEXT    NOT NULL DEFAULT '',
  program        TEXT    NOT NULL DEFAULT '',
  preferred_time TEXT    NOT NULL DEFAULT '',
  message        TEXT    NOT NULL DEFAULT '',
  status        TEXT    NOT NULL DEFAULT 'New'
                CHECK (status IN ('New','Called','Call Again','Ask Feedback','Closed')),
  handled_by     INTEGER,
  notes          TEXT    NOT NULL DEFAULT '',
  follow_up_date TEXT    NOT NULL DEFAULT '',
  updated_at     TEXT,
  created_at     TEXT    NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id)   REFERENCES users(id)        ON DELETE SET NULL,
  FOREIGN KEY (handled_by) REFERENCES counsellors(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS archived_jobs (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL,
  job_id     INTEGER NOT NULL,
  created_at TEXT    NOT NULL DEFAULT (datetime('now')),
  UNIQUE (user_id, job_id),
  FOREIGN KEY (user_id) REFERENCES users(id)        ON DELETE CASCADE,
  FOREIGN KEY (job_id)  REFERENCES jobs(id)         ON DELETE CASCADE
);
`);

// --- Migrations for databases created before the counsellor feature ------
const addColumnIfMissing = (table, column, definition) => {
  const cols = db.prepare(`PRAGMA table_info(${table})`).all();
  if (!cols.some((c) => c.name === column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition};`);
  }
};

addColumnIfMissing("callback_requests", "handled_by", "INTEGER");
addColumnIfMissing("callback_requests", "notes", "TEXT NOT NULL DEFAULT ''");
addColumnIfMissing("callback_requests", "follow_up_date", "TEXT NOT NULL DEFAULT ''");
addColumnIfMissing("callback_requests", "updated_at", "TEXT");
export default db;
