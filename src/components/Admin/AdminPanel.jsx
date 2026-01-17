import React from "react";
import { Link } from "react-router-dom";

function AdminPanel() {
  return (
    <div>
      <h1>Admin Panel</h1>
      <nav>
        <ul style={{ listStyleType: "none", padding: 0 }}>
          <li style={{ margin: "10px 0" }}>
            <Link to="/admin/manage-movies">Manage Movies</Link>
          </li>
          <li style={{ margin: "10px 0" }}>
            <Link to="/admin/manage-theatres">Manage Theatres</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default AdminPanel;
