import React, { useEffect, useState } from "react";
import { useDelete } from "./useDelete";
import "./Home.css";
import { Navigate, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  const { deleteSiswa, loading } = useDelete();

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:3001/api/siswa");
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteSiswa(id);
      setData(data.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loadingData) return <p>Loading...</p>;

  return (
    <div className="container">
      <h2>Data Siswa</h2>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Kelas</th>
            <th>Email</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.map((siswa, index) => (
            <tr key={siswa.id}>
              <td>{index + 1}</td>
              <td>{siswa.nama}</td>
              <td>{siswa.kelas}</td>
              <td>{siswa.email}</td>
              <td>
                <button
                  className="btn-hapus"
                  onClick={() => handleDelete(siswa.id)}
                  disabled={loading}
                >
                  {loading ? "Menghapus..." : "🗑️ Hapus"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <button className="btn-data" onClick={() => navigate("./dataBaru")}>
          Tambah Data
        </button>
      </div>
    </div>
  );
}

export default Home;
