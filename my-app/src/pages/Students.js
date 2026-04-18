import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "./Layout";
import "./Students.css";

function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [className, setClassName] = useState("");
  const [age, setAge] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchStudents = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // ADD + EDIT
  const addStudent = async () => {
    if (!name || !className || !age) {
      return alert("Fill all fields");
    }

    try {
      if (editId) {
        // UPDATE
        await API.put(`/students/${editId}`, {
          name,
          class: className,
          age,
        });
        setEditId(null);
      } else {
        // CREATE
        await API.post("/students", {
          name,
          class: className,
          age,
        });
      }

      // Reset form
      setName("");
      setClassName("");
      setAge("");

      fetchStudents();
    } catch (err) {
      console.log(err);
      alert("Error saving student");
    }
  };

  const deleteStudent = async (id) => {
    await API.delete(`/students/${id}`);
    fetchStudents();
  };

  // EDIT CLICK
  const handleEdit = (student) => {
    setName(student.name);
    setClassName(student.class);
    setAge(student.age);
    setEditId(student._id);
  };

  return (
    <Layout>
      <div className="students-container">

        <h2>Students Management</h2>

        {/* Form */}
        <div className="student-form">
          <input
            value={name}
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
          />
          <input
            value={className}
            placeholder="Class"
            onChange={(e) => setClassName(e.target.value)}
          />
          <input
            value={age}
            placeholder="Age"
            onChange={(e) => setAge(e.target.value)}
          />

          <button onClick={addStudent}>
            {editId ? "Update Student" : "Add Student"}
          </button>

          {/* Cancel Edit */}
          {editId && (
            <button
              style={{ background: "#6b7280" }}
              onClick={() => {
                setEditId(null);
                setName("");
                setClassName("");
                setAge("");
              }}
            >
              Cancel
            </button>
          )}
        </div>

        {/* List */}
        <div className="student-list">
          {students.length === 0 ? (
            <p>No students found</p>
          ) : (
            students.map((s) => (
              <div className="student-card" key={s._id}>
                <div>
                  <h3>{s.name}</h3>
                  <p>Class: {s.class}</p>
                  <p>Age: {s.age}</p>
                </div>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button onClick={() => handleEdit(s)}>
                    Edit
                  </button>

                  <button
                    onClick={() => deleteStudent(s._id)}
                    style={{ background: "#ef4444", color: "#fff" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </Layout>
  );
}

export default Students;