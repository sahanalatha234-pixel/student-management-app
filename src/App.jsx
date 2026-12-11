
import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "https://student-management-app-lup0.onrender.com/students";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  // Load students from MySQL through backend
  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load students");
        return res.json();
      })
      .then((data) => setStudents(data))
      .catch((err) => console.error(err));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    const student = { name, email, department, phone };

    try {
      const response = await fetch(
        editId ? `${API_URL}/${editId}` : API_URL,
        {
          method: editId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(student),
        }
      );

      if (!response.ok) throw new Error("Save failed");

      const data = await response.json();

      if (editId) {
        setStudents(students.map((s) =>
          s.id === editId ? { ...student, id: editId } : s
        ));
        setEditId(null);
      } else {
        setStudents([...students, { ...student, id: data.id }]);
      }

      setName("");
      setEmail("");
      setDepartment("");
      setPhone("");
    } catch (error) {
      console.error(error);
      alert("Unable to save student. Check backend server.");
    }
  }

  function handleEdit(student) {
    setName(student.name);
    setEmail(student.email);
    setDepartment(student.department);
    setPhone(student.phone);
    setEditId(student.id);
  }

  async function handleDelete(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Delete failed");

      setStudents(students.filter((s) => s.id !== id));
    } catch (error) {
      console.error(error);
      alert("Unable to delete student.");
    }
  }

  const filteredStudents = students.filter((s) =>
  s.name.toLowerCase().includes(search.toLowerCase()) ||
  s.department.toLowerCase().includes(search.toLowerCase())
);
  return (
    <div className="container">
      <h1>Student Management System</h1>
      <p>Manage your students in one place</p>

      <div className="form-card">
        <h2>{editId ? "Edit Student" : "Student Registration"}</h2>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Student Name"
            value={name} onChange={(e) => setName(e.target.value)} required />

          <input type="email" placeholder="Email Address"
            value={email} onChange={(e) => setEmail(e.target.value)} required />

          <input type="text" placeholder="Department"
            value={department} onChange={(e) => setDepartment(e.target.value)} required />

          <input type="tel" placeholder="Phone Number"
            value={phone} onChange={(e) => setPhone(e.target.value)}
            required pattern="[0-9]{10}" title="Enter a 10-digit phone number" />

          <button type="submit">
            {editId ? "Update Student" : "Register Student"}
          </button>
        </form>
      </div>

      <div className="form-card">
        <h2>Student Details ({students.length})</h2>

        <input type="text" placeholder="Search students by name..."
          value={search} onChange={(e) => setSearch(e.target.value)} />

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
