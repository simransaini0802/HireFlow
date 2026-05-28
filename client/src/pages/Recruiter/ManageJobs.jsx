import { useState } from "react";

const ManageJobs = () => {
  // STATE

  const [jobs, setJobs] =
    useState(
      JSON.parse(
        localStorage.getItem("jobs")
      ) || []
    );

  // DELETE JOB

  const deleteJob = (index) => {
    const updatedJobs = [...jobs];

    updatedJobs.splice(index, 1);

    setJobs(updatedJobs);

    localStorage.setItem(
      "jobs",
      JSON.stringify(updatedJobs)
    );

    alert("Job Deleted ✅");
  };

  return (
    <div style={container}>
      <h1>Manage Jobs 📋</h1>

      {jobs.length === 0 ? (
        <p>No Jobs Posted</p>
      ) : (
        jobs.map((job, index) => (
          <div key={index} style={card}>
            <h2>{job.title}</h2>

            <p>
              Company: {job.company}
            </p>

            <p>
              Salary: {job.salary}
            </p>

            <button
              style={deleteBtn}
              onClick={() =>
                deleteJob(index)
              }
            >
              Delete Job
            </button>
          </div>
        ))
      )}
    </div>
  );
};

// STYLES

const container = {
  padding: "50px",
  background: "#f5f7fb",
  minHeight: "100vh",
};

const card = {
  width: "450px",
  background: "white",
  padding: "30px",
  borderRadius: "15px",
  marginTop: "20px",
  boxShadow:
    "0 5px 20px rgba(0,0,0,0.1)",
};

const deleteBtn = {
  marginTop: "20px",
  padding: "12px 20px",
  background: "#ef4444",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default ManageJobs;