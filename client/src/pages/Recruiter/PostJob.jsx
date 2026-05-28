import { useState } from "react";

const PostJob = () => {
  const [job, setJob] = useState({
    title: "",
    company: "",
    salary: "",
  });

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // GET OLD JOBS

    const oldJobs =
      JSON.parse(
        localStorage.getItem("jobs")
      ) || [];

    // ADD NEW JOB

    oldJobs.push(job);

    // SAVE JOBS

    localStorage.setItem(
      "jobs",
      JSON.stringify(oldJobs)
    );

    alert("Job Posted ✅");

    setJob({
      title: "",
      company: "",
      salary: "",
    });
  };

  return (
    <div style={container}>
      <h1>Post Job 🚀</h1>

      <form
        onSubmit={handleSubmit}
        style={form}
      >
        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={job.title}
          onChange={handleChange}
          style={input}
          required
        />

        <input
          type="text"
          name="company"
          placeholder="Company Name"
          value={job.company}
          onChange={handleChange}
          style={input}
          required
        />

        <input
          type="text"
          name="salary"
          placeholder="Salary"
          value={job.salary}
          onChange={handleChange}
          style={input}
          required
        />

        <button style={button}>
          Post Job
        </button>
      </form>
    </div>
  );
};

const container = {
  padding: "50px",
  background: "#f5f7fb",
  minHeight: "100vh",
};

const form = {
  width: "400px",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  marginTop: "30px",
};

const input = {
  padding: "15px",
  borderRadius: "8px",
  border: "1px solid #ddd",
};

const button = {
  padding: "15px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
};

export default PostJob;