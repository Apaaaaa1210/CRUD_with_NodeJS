const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "siswa_db",
});

db.connect((err) => {
  if (err) {
    console.error("❌ Koneksi DB gagal:", err);
  } else {
    console.log("✅ Database terhubung");
  }
});

module.exports = db;
