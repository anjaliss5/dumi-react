import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import "./Candidate.css"; // External CSS for styling

const Candidate = () => {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
const [searchTerm, setSearchTerm] = useState("");

const filteredJobs = jobs.filter((job) =>
  job.title.toLowerCase().includes(searchTerm.toLowerCase())
);
const currentJobs = filteredJobs.slice(indexOfFirstRecord, indexOfLastRecord);
const totalPages = Math.ceil(filteredJobs.length / recordsPerPage);


  const handleEdit = (job) => {
  navigate("/form", { state: { job } });  // Push job data to Form component
};

  const handleDelete = (id) => {
  Swal.fire({
    title: 'Are you sure?',
    text: "This job will be permanently deleted!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, delete it!',
  }).then((result) => {
    if (result.isConfirmed) {
      axios
        .delete(`http://localhost:8000/api/jobs/${id}`)
        .then(() => {
          setJobs((prevJobs) => prevJobs.filter((job) => job.id !== id));
          Swal.fire(
            'Deleted!',
            'The job application has been deleted.',
            'success'
          );
        })
        .catch((err) => {
          Swal.fire(
            'Error!',
            'Failed to delete the job.',
            'error'
          );
          console.error("Delete failed:", err);
        });
    }
  });
};


 useEffect(() => {
  axios
    .get("http://localhost:8000/api/jobs")
    .then((response) => {
      const sortedJobs = response.data.data.sort((a, b) => b.id - a.id); // sort descending
      setJobs(sortedJobs);
    })
    .catch((error) => {
      console.error("Failed to fetch jobs:", error);
    });
}, []);

  return (
    <div className="candidate-container">
      <h2 className="candidate-heading">Candidate Listings</h2>
      <div className="search-bar-container">
  <input
    type="text"
    className="search-bar"
    placeholder="Search by job title..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>

      <table className="candidate-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Type</th>
            <th>Designation</th>
            <th>Experience</th>
            <th>Notice period</th>
            <th>Action</th>
          </tr>
        </thead>
      <tbody>
  {currentJobs.length > 0 ? (
    currentJobs.map((job, index) => (
      <tr key={job.id}>
        <td>{indexOfFirstRecord + index + 1}</td>
        <td>{job.title}</td>
        <td>{job.type}</td>
        <td>{job.designation}</td>
        <td>{job.applications}</td>
        <td>{job.duration}</td>
        <td>
          <button className="edit-btn" onClick={() => handleEdit(job)}>Edit</button>
          <button className="delete-btn" onClick={() => handleDelete(job.id)}>Delete</button>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="7" className="no-results">
        No results found.
      </td>
    </tr>
  )}
</tbody>

      </table>
     <div className="pagination-container">
  <button
    className="pagination-btn"
    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
    disabled={currentPage === 1}
  >
    &laquo; Prev
  </button>

  {[...Array(totalPages)].map((_, idx) => (
    <button
      key={idx + 1}
      className={`pagination-btn ${currentPage === idx + 1 ? "active" : ""}`}
      onClick={() => setCurrentPage(idx + 1)}
    >
      {idx + 1}
    </button>
  ))}

  <button
    className="pagination-btn"
    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
    disabled={currentPage === totalPages}
  >
    Next &raquo;
  </button>
</div>


    </div>
  );
};

export default Candidate;
