import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import this
import "./Topbar.css";

const Topbar = () => {
  const navigate = useNavigate(); // ✅ Initialize navigate

  const handlePostJob = () => {
    navigate("/form"); // Navigate to form page without job data
  };

  return (
    <header className="topbar">
      <div>
        <h2>Hello, welcome to demo site</h2>
        <p>Here’s your dashboard overview & access to active opportunities</p>
      </div>
      <button className="post-job-btn" onClick={handlePostJob}>
        Apply Here
      </button>
    </header>
  );
};

export default Topbar;
