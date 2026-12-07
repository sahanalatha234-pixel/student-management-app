
import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    const student = {
      id: editId || Date.now(),
      name,
      email,
      department,
      phone
    };

    if (editId) {
      setStudents(students.map((s) =>
        s.id === editId ? student : s
      ));
      setEditId(null);
    } else {
      setStudents([...students, student]);
    }

    setName("");
    setEmail("");
    setDepartment("");
    setPhone("");
  }

  function handleEdit(student) {
    setName(student.name);
    setEmail(student.email);
    setDepartment(student.department);
    setPhone(student.phone);
    setEditId(student.id);
  }

  function handleDelete(id) {
    setStudents(students.filter((s) => s.id !== id));
  }

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Student Management System</h1>
      <p>Manage your students in one place</p>

      <div className="form-card">
        <h2>{editId ? "Edit Student" : "Student Registration"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            pattern="[0-9]{10}"
            title="Enter a 10-digit phone number"
          />

          <button type="submit">
            {editId ? "Update Student" : "Register Student"}
          </button>
        </form>
      </div>

      <div className="form-card">
        <h2>Student Details ({students.length})</h2>

        <input
          type="text"
          placeholder="Search students by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredStudents.length === 0 ? (
          <p>No students found.</p>
        ) : (
          filteredStudents.map((student) => (
            <div className="student-item" key={student.id}>
              <h3>{student.name}</h3>
              <p>Email: {student.email}</p>
              <p>Department: {student.department}</p>
              <p>Phone: {student.phone}</p>

              <button type="button" onClick={() => handleEdit(student)}>
                Edit
              </button>

              <button type="button" onClick={() => handleDelete(student.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
