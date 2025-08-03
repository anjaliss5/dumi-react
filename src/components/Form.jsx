import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Form.css";
import Swal from 'sweetalert2';

const initialForm = {
  title: "",
  type: "Full Time",
  designation: "Backend Developer",
  applications: "",
  duration: "",
  description: "",
};

const Form = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const jobToEdit = location.state?.job;

  const [form, setForm] = useState(initialForm);
  const [isEdit, setIsEdit] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (jobToEdit) {
      setForm(jobToEdit);
      setIsEdit(true);
    }
  }, [jobToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" })); // Clear error when user types
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Name is required";
    if (!form.applications) newErrors.applications = "Experience is required";
    if (!form.duration) newErrors.duration = "Duration is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const url = isEdit
        ? `http://localhost:8000/api/jobs/${form.id}`
        : "http://localhost:8000/api/jobs";

      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Something went wrong!");

      await res.json();

      Swal.fire({
        icon: 'success',
        title: isEdit ? 'Application updated successfully!' : 'Application submitted successfully!',
        confirmButtonColor: '#3085d6',
        confirmButtonText: 'OK',
      }).then(() => {
        setForm(initialForm);
        navigate("/candidate");
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Failed to submit job.',
        text: 'Please try again.',
      });
    }
  };

  return (
    <div className="job-form-container">
      <h2 className="candidate-heading">{isEdit ? "Edit Form" : "Apply Form"}</h2>
      <form className="job-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <input
              name="title"
              placeholder="Enter Your Name"
              value={form.title}
              onChange={handleChange}
              className={errors.title ? "error" : ""}
            />
            {errors.title && <span className="error-text">{errors.title}</span>}
          </div>

          <div className="form-group">
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              <option value="">Select Type</option>
              <option value="Full Time">Full Time</option>
              <option value="Part Time">Part Time</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          <div className="form-group">
            <select
              name="designation"
              value={form.designation}
              onChange={handleChange}
            >
              <option value="">Select Designation</option>
              <option value="Backend Developer">Backend Developer</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="UI/UX Designer">UI/UX Designer</option>
              <option value="Web Designer">Web Designer</option>
              <option value="WordPress Developer">WordPress Developer</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <input
              name="applications"
              type="number"
              placeholder="Experience"
              value={form.applications}
              onChange={handleChange}
              className={errors.applications ? "error" : ""}
            />
            {errors.applications && <span className="error-text">{errors.applications}</span>}
          </div>

          <div className="form-group">
            <input
              name="duration"
              type="number"
              placeholder="Notice Period (in days)"
              value={form.duration}
              onChange={handleChange}
              className={errors.duration ? "error" : ""}
            />
            {errors.duration && <span className="error-text">{errors.duration}</span>}
          </div>
        </div>

        <textarea
          name="description"
          placeholder="Job Description"
          value={form.description}
          onChange={handleChange}
          rows={4}
        />

        <div className="form-actions">
          <button type="submit" className="view-btn">
            {isEdit ? "Update" : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Form;
