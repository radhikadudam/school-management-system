import { Link } from "react-router-dom";
import Layout from "./Layout";
import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [studentCount, setStudentCount] = useState(0);

  const fetchStudents = async () => {
    try {
      const res = await API.get("/students");
      setStudentCount(res.data.length);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <Layout>
      <h1 style={styles.heading}>Dashboard</h1>

      <div style={styles.cards}>

        <div style={styles.card}>
          <h3>Total Students</h3>
          <h1>{studentCount}</h1>
          <p>Manage all students</p>
          <Link to="/students">
            <button style={styles.btn}>Go</button>
          </Link>
        </div>

        <div style={styles.card}>
          <h3>Tasks</h3>
          <p>Assign & track tasks</p>
          <Link to="/tasks">
            <button style={styles.btn}>Go</button>
          </Link>
        </div>

      </div>
    </Layout>
  );
}

const styles = {
  heading: {
    marginBottom: "20px"
  },

  cards: {
    display: "flex",
    gap: "20px"
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    width: "220px"
  },

  btn: {
    marginTop: "10px",
    padding: "8px 12px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default Dashboard;