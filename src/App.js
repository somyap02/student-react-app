import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import AddStudent from "./AddStudent";
import ViewStudents from "./ViewStudents";
import "./style.css";

function App() {
  const [students, setStudents] = useState([]);

  return (
    <BrowserRouter>
      <nav style={{ padding: 10 }}>
        <Link to="/" style={{ margin: 10 }}>Home</Link>
        <Link to="/add" style={{ margin: 10 }}>Add Student</Link>
        <Link to="/view" style={{ margin: 10 }}>View Students</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddStudent students={students} setStudents={setStudents} />} />
        <Route path="/view" element={<ViewStudents students={students} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;