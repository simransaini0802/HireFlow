const AppliedJobs = () => {
  // CURRENT USER

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // GET APPLICATIONS

  const applications =
    JSON.parse(
      localStorage.getItem(
        "applications"
      )
    ) || [];

  // FILTER CURRENT USER APPLICATIONS

  const myApplications =
    applications.filter(
      (app) =>
        app.email === user.email
    );

  return (
    <div style={container}>
      <h1>Applied Jobs ✅</h1>

      {myApplications.length === 0 ? (
        <p>No Applied Jobs</p>
      ) : (
        myApplications.map(
          (job, index) => (
            <div
              key={index}
              style={card}
            >
              <h2>{job.title}</h2>

              <p>
                Company: {job.company}
              </p>

              <p>
                Salary: {job.salary}
              </p>

              <p>
                Status: {job.status}
              </p>
            </div>
          )
        )
      )}
    </div>
  );
};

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

export default AppliedJobs;