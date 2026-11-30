// Usage (from /server):  node list-callbacks.js
import db from "./db.js";

const rows = db
  .prepare("SELECT * FROM callback_requests ORDER BY datetime(created_at) DESC")
  .all();

if (!rows.length) console.log("No call requests yet.");
for (const r of rows) {
  console.log(
    `#${r.id} [${r.status}] ${r.created_at}\n  ${r.name} | ${r.phone} | ${r.email || "-"}\n  Program: ${r.program || "-"} | Best time: ${r.preferred_time || "-"}\n  ${r.message || ""}\n`
  );
}