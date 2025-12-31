import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Data.css";

function Data() {
  const [id, setId] = useState("");
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const dataBaru = { id, nama, kelas, email };

    try {
      const res = await fetch("http://localhost:3001/api/siswa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataBaru),
      });

      if (!res.ok) throw new Error("Gagal tambah data");

      alert("Data berhasil ditambahkan!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>Tambah Siswa</h2>

      <label>Id:</label>
      <input value={id} onChange={(e) => setId(e.target.value)} />

      <label>Nama:</label>
      <input value={nama} onChange={(e) => setNama(e.target.value)} />

      <label>Kelas:</label>
      <input value={kelas} onChange={(e) => setKelas(e.target.value)} />

      <label>Email:</label>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />

      <button type="submit">Simpan Data</button>
    </form>
  );
}

export default Data;
