function ViewStudents({ students }) {
  return (
    <div>
      <h2>Student List</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr><th>Name</th><th>ID</th><th>CGPA</th></tr>
        </thead>
        <tbody>
          {students.map((s, i)=>(
            <tr key={i}><td>{s.name}</td><td>{s.id}</td><td>{s.cgpa}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default ViewStudents;