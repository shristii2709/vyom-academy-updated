// server/list-users.js
// Developer utility — prints every registered user to the terminal.
// Run from the project root:  node server/list-users.js
//
// Passwords are NEVER shown (only the fact that a hash exists).

import db from "./db.js";

const users = db.prepare(
  `SELECT id, name, email, role, interest, created_at
     FROM users
    ORDER BY datetime(created_at) DESC`
).all();

if (users.length === 0) {
  console.log("\n  No users registered yet.\n");
  process.exit(0);
}

console.log(`\n  VYOM ACADEMY — ${users.length} registered user(s)\n`);
console.log("  " + "─".repeat(90));
console.log(
  "  " +
  "ID".padEnd(5) +
  "NAME".padEnd(22) +
  "EMAIL".padEnd(30) +
  "ROLE".padEnd(10) +
  "INTEREST".padEnd(20) +
  "JOINED"
);
console.log("  " + "─".repeat(90));

for (const u of users) {
  console.log(
    "  " +
    String(u.id).padEnd(5) +
    (u.name || "").slice(0, 20).padEnd(22) +
    (u.email || "").padEnd(30) +
    (u.role || "").padEnd(10) +
    (u.interest || "—").slice(0, 18).padEnd(20) +
    u.created_at
  );
}
console.log("  " + "─".repeat(90));

// Also show each user's enrollments + archived jobs count
console.log("\n  Per-user activity:");
console.log("  " + "─".repeat(50));
for (const u of users) {
  const enrollments = db
    .prepare("SELECT COUNT(*) as c FROM enrollments WHERE user_id = ?")
    .get(u.id);
  const archived = db
    .prepare("SELECT COUNT(*) as c FROM archived_jobs WHERE user_id = ?")
    .get(u.id);
  console.log(
    `  #${u.id} ${u.name} — ${enrollments.c} course(s), ${archived.c} archived job(s)`
  );
}
console.log("");
process.exit(0);