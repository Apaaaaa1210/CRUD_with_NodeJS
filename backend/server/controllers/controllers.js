const db = require("../config/db");

exports.getSiswa = (req, res) => {
  const sql = "SELECT * FROM  siswa";
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
};

exports.createSiswa = (req, res) => {
  const { id, nama, kelas, email } = req.body;

  if (!nama || !kelas || !email) {
    return res
      .status(400)
      .json({ message: "Nama , kelas dan email wajib di isi " });
  }

  const sql = id
    ? "INSERT INTO siswa (id, nama, kelas, email) VALUES (?,?,?,?)"
    : "INSERT INTO siswa (nama, kelas, email) VALUES (?,?,?)";

  const values = id ? [id, nama, kelas, email] : [nama, kelas, email];

  db.query(sql, values, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({
      message: "Data berhasil ditambahkan",
      id: result.insertId,
    });
  });
};

exports.updateSiswa = (req, res) => {
  const { id } = req.params;
  const { nama, kelas, email } = req.body;

  if (!nama || !kelas || !email) {
    return res.status(400).json({ message: " Semua field wajib di isi" });
  }

  const sql = "UPDATE siswa SET nama = ?, kelas = ?, email =? WHERE id = ?";
  db.query(sql, [nama, kelas, email, id], (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Data berhasil diupdate" });
  });
};

exports.deleteSiswa = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM siswa WHERE id = ?", [id], (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "Data berhasil dihapus" });
  });
};
