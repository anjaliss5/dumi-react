import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState({
    title: "",
    type: "",
    status: "",
    applications: "",
    duration: "",
  });

  useEffect(() => {
    axios.get(`http://localhost:8000/api/jobs/${id}`).then((res) => {
      setJob(res.data.data); // Adjust according to your API response
    });
  }, [id]);

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:8000/api/jobs/${id}`, job)
      .then(() => {
        alert("Job updated successfully!");
        navigate("/Candidate");
      })
      .catch((err) => console.error("Update failed:", err));
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Edit Job</h2>
      <form onSubmit={handleSubmit}>
        <label>Title: <input name="title" value={job.title} onChange={handleChange} /></label><br />
        <label>Type: <input name="type" value={job.type} onChange={handleChange} /></label><br />
        <label>Status: <input name="status" value={job.status} onChange={handleChange} /></label><br />
        <label>Applications: <input name="applications" value={job.applications} onChange={handleChange} /></label><br />
        <label>Duration: <input name="duration" value={job.duration} onChange={handleChange} /></label><br />
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default EditJob;
