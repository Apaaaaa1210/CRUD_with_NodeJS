const express = require("express");
const cors = require("cors");
const siswaController = require("./controllers/controllers");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/siswa", siswaController.getSiswa);
app.post("/api/siswa", siswaController.createSiswa);
app.put("/api/siswa/:id", siswaController.updateSiswa);
app.delete("/api/siswa/:id", siswaController.deleteSiswa);

app.listen(3001, () => {
  console.log("✅ Backend jalan di http://localhost:3001");
});
