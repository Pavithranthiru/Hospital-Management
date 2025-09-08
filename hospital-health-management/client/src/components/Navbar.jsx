import React from "react";

export default function Navbar({ onLogout }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "12px 16px", borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.1)", marginBottom: 16 }}>
      <div><strong>HHMS</strong> — Hospital Health Management</div>
      <div>
        {user ? <span style={{ marginRight: 12 }}>👤 {user.name} ({user.role})</span> : null}
        <button onClick={onLogout}>Logout</button>
      </div>
    </div>
  );
}
