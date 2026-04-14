const pool = require("./mysql.config"); // your pool file

const fs = require("fs");
const path = require("path");
async function runMigrations() {
  try {
    const migrationsDir = path.join(__dirname, "../migrations");
    const files = fs.readdirSync(migrationsDir).sort();

    for (const file of files) {
      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, "utf-8");

      console.log(`Running: ${file}`);
      await pool.query(sql);
      console.log(`Done: ${file}`);
    }

    process.exit(0);
  } catch (err) {
    console.error("Migration failed:", err);
    process.exit(1);
  }
}

module.exports = runMigrations()
