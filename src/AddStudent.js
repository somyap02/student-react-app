import React, { useState } from "react";

function AddStudent({ students, setStudents }) {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [cgpa, setCgpa] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStudents([...students, { name, id, cgpa }]);
    setName(""); setId(""); setCgpa("");
  };

  return (
    <div>
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} /><br/>
        <input placeholder="ID" value={id} onChange={(e)=>setId(e.target.value)} /><br/>
        <input placeholder="CGPA" value={cgpa} onChange={(e)=>setCgpa(e.target.value)} /><br/>
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddStudent;