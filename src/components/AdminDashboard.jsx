import React from "react";
import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🎬 Admin Dashboard</h1>
        <p style={styles.subtitle}>Manage your movies and theatres from here.</p>

        <div style={styles.buttonContainer}>
          <Link to="/admin/manage-movies" style={styles.button}>
            🎞️ Manage Movies
          </Link>
          <Link to="/admin/manage-theatres" style={styles.button}>
            🏢 Manage Theatres
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #1f1c2c, #928dab)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    textAlign: "center",
    maxWidth: "400px",
    width: "100%",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "10px",
    color: "#333",
  },
  subtitle: {
    fontSize: "1rem",
    marginBottom: "30px",
    color: "#666",
  },
  buttonContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  button: {
    backgroundColor: "#007bff",
    color: "white",
    padding: "12px 20px",
    borderRadius: "8px",
    textDecoration: "none",
    fontSize: "1rem",
    transition: "background-color 0.3s",
  },
};

export default AdminDashboard;
