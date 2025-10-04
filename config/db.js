import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

const db = mysql.createConnection({
  host: process.env.DB_HOST || "127.0.0.1",   // MySQL host
  user: process.env.DB_USER || "root",        // default XAMPP user
  password: process.env.DB_PASS || "",        // default empty in XAMPP
  database: process.env.DB_NAME || "luct_reports",
  port: process.env.DB_PORT || 3306           // default MySQL port
});

// Connect to database
db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1); // Stop the app if DB fails
  }
  console.log("✅ MySQL connected...");
});

export default db;
