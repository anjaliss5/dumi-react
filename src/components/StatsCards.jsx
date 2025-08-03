import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";
import "./StatsCards.css";

// 🔵 Dummy data
const todayApplied = 12;
const totalApplied = 260;
const target = 300;

const percentageAchieved = ((totalApplied / target) * 100).toFixed(1); // 1 decimal

const stats = [
  { label: "Today's Applied", value: todayApplied, color: "#e0f7fa" },
  { label: "Total Applied", value: totalApplied, color: "#ffe0b2" },
  { label: "Target Achieved", value: `${percentageAchieved}%`, color: "#e1bee7" },
];

// 🔵 Sample chart data
const barData = [
  { name: "Jan", jobs: 30 },
  { name: "Feb", jobs: 50 },
  { name: "Mar", jobs: 20 },
  { name: "Apr", jobs: 60 },
];

const pieData = [
  { name: "Shortlisted", value: 90 },
  { name: "Interviewed", value: 60 },
  { name: "Hired", value: 30 },
];

const pieColors = ["#8884d8", "#82ca9d", "#ffc658"];

const StatsCards = () => (
  <div className="stats-wrapper">
    {/* First Row */}
    <div className="stats-cards">
      {stats.map((stat) => (
        <div className="stat-card" style={{ background: stat.color }} key={stat.label}>
          <div className="stat-value">{stat.value}</div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>

    {/* Second Row (Charts) */}
    <div className="custom-cards">
      {/* Bar Chart */}
      <div className="custom-card">
        <h4>Monthly Job Stats</h4>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={barData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="jobs" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="custom-card">
        <h4>Candidate Status</h4>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={70}
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default StatsCards;
