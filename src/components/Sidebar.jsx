import React from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";
const Sidebar = () => (
  <aside className="sidebar">
    <div className="sidebar-logo">Demo Site</div>
    <nav>
      <ul>
        <li className="active"><Link to="/">Home</Link></li>
        <li><Link to="/Form">Apply here</Link></li>
        <li><Link to="/Candidate">Candidate</Link></li>
        <li>Plans</li>
        <li>Settings</li>
        <li>Log Out</li>
      </ul>
    </nav>
  </aside>
);

export default Sidebar;