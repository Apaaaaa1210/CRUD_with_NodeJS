// App.jsx - BENAR
import { useState } from "react";
import Home from "../src/component/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Data from "./component/dataBaru";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dataBaru" element={<Data />} />
      </Routes>
    </Router>
  );
}

export default App;
