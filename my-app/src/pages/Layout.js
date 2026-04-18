import { Link, useLocation } from "react-router-dom";

function Layout({ children }) {
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const activeLink = (path) => ({
    ...styles.link,
    background: location.pathname === path ? "#334155" : "transparent",
    color: location.pathname === path ? "#fff" : "#cbd5f5",
    padding: "8px",
    borderRadius: "5px"
  });

  return (
    <div style={styles.container}>

      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>Admin</h2>

        <Link to="/dashboard" style={activeLink("/dashboard")}>
          Dashboard
        </Link>

        <Link to="/students" style={activeLink("/students")}>
          Students
        </Link>

        <Link to="/tasks" style={activeLink("/tasks")}>
          Tasks
        </Link>

        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        {children}
      </div>

    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Arial, sans-serif",
    background: "#f5f6fa"
  },

  sidebar: {
    width: "220px",
    background: "#1e293b",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    padding: "20px"
  },

  logo: {
    marginBottom: "30px"
  },

  link: {
    textDecoration: "none",
    marginBottom: "10px",
    cursor: "pointer"
  },

  logout: {
    marginTop: "auto",
    padding: "10px",
    background: "#ef4444",
    border: "none",
    color: "#fff",
    borderRadius: "5px",
    cursor: "pointer"
  },

  main: {
    flex: 1,
    padding: "30px",
    overflowY: "auto"
  }
};

export default Layout;