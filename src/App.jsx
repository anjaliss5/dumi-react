import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import StatsCards from "./components/StatsCards";
import Candidate from "./components/Candidate";
import Form from "./components/Form";

import "./App.css";

function App() {
  return (
    <Router>
      <div className="dashboard-container">
        <Sidebar />
        <main className="main-content">
          <Topbar />
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <StatsCards />
                </>
              }
            />
            <Route path="/form" element={<Form />} />
            <Route path="/Candidate" element={<Candidate />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
