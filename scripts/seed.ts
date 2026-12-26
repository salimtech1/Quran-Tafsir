import "dotenv/config";
import { ensureSeeded } from "../src/db/seed";
import { pool } from "../src/db";

async function main() {
  try {
    await ensureSeeded();
    console.log("Quran, topics, and daily lessons are seeded.");
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exitCode = 1;
});
