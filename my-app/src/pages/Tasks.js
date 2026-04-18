import { useEffect, useState } from "react";
import Layout from "./Layout";
import API from "../services/api";
import "./Tasks.css";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [students, setStudents] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [studentId, setStudentId] = useState("");

  const fetchStudents = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchStudents();
    fetchTasks();
  }, []);

  const createTask = async () => {
    if (!title || !description || !studentId) {
      return alert("Fill all fields");
    }

    await API.post("/tasks", {
      title,
      description,
      studentId,
    });

    setTitle("");
    setDescription("");
    setStudentId("");

    fetchTasks();
  };

  const completeTask = async (id) => {
    await API.put(`/tasks/${id}`);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  return (
    <>
    <Layout>
       <div className="tasks-container">
      <h2>Task Management</h2>

      {/* Form */}
      <div className="task-form">
        <input
          value={title}
          placeholder="Title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          value={description}
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
        >
          <option value="">Select Student</option>
          {students.map((s) => (
            <option key={s._id} value={s._id}>
              {s.name}
            </option>
          ))}
        </select>

        <button onClick={createTask}>Assign Task</button>
      </div>

      {/* Task List */}
      <div className="task-list">
        {tasks.length === 0 ? (
          <p>No tasks available</p>
        ) : (
          tasks.map((t) => (
            <div className="task-card" key={t._id}>
              <div>
                <h3>{t.title}</h3>
                <p>{t.description}</p>
                <p>
                  Student: <b>{t.studentId?.name || "N/A"}</b>
                </p>
                <p className={t.completed ? "done" : "pending"}>
                  {t.completed ? "Completed" : "Pending"}
                </p>
              </div>

              <div className="task-actions">
                {!t.completed && (
                  <button
                    className="complete-btn"
                    onClick={() => completeTask(t._id)}
                  >
                    Mark Done
                  </button>
                )}

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(t._id)}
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
    </>
    
  );
}

export default Tasks;