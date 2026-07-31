import React from "react";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <h3>Menu</h3>

      <ul>
        <li>🏠 Home</li>
        <li>📊 Dashboard</li>
        <li>👤 Profile</li>
        <li>⚙ Settings</li>
      </ul>
    </div>
  );
}

export default Sidebar;