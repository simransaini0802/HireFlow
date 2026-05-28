const BrowseJobs = () => {
  // GET JOBS

  const jobs =
    JSON.parse(
      localStorage.getItem("jobs")
    ) || [];

  // GET CURRENT USER

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // APPLY JOB

  const applyJob = (job) => {
    // GET OLD APPLICATIONS

    const oldApplications =
      JSON.parse(
        localStorage.getItem(
          "applications"
        )
      ) || [];

    // CHECK ALREADY APPLIED

    const alreadyApplied =
      oldApplications.find(
        (item) =>
          item.email ===
            user.email &&
          item.title === job.title
      );

    if (alreadyApplied) {
      alert(
        "Already Applied ❌"
      );

      return;
    }

    // NEW APPLICATION

    const application = {
      ...job,
      applicant: user.name,
      email: user.email,
      status: "Applied",
    };

    // SAVE

    oldApplications.push(
      application
    );

    localStorage.setItem(
      "applications",
      JSON.stringify(
        oldApplications
      )
    );

    alert(
      "Application Submitted ✅"
    );
  };

  return (
    <div style={container}>
      <h1>Browse Jobs 🚀</h1>

      {jobs.length === 0 ? (
        <p>No Jobs Available</p>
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
              style={button}
              onClick={() =>
                applyJob(job)
              }
            >
              Apply Now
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
};

const button = {
  marginTop: "15px",
  padding: "12px 20px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
};

export default BrowseJobs;