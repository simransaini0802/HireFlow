import { useState } from "react";

const Applicants = () => {
  const [applications, setApplications] =
    useState(
      JSON.parse(
        localStorage.getItem(
          "applications"
        )
      ) || []
    );

  // UPDATE STATUS

  const updateStatus = (
    index,
    newStatus
  ) => {
    const updatedApplications = [
      ...applications,
    ];

    updatedApplications[index].status =
      newStatus;

    setApplications(
      updatedApplications
    );

    localStorage.setItem(
      "applications",
      JSON.stringify(
        updatedApplications
      )
    );

    alert(
      `Application ${newStatus} ✅`
    );
  };

  return (
    <div style={container}>
      <h1>Applicants 👨‍💼</h1>

      {applications.length === 0 ? (
        <p>No Applications Yet</p>
      ) : (
        applications.map(
          (app, index) => (
            <div
              key={index}
              style={card}
            >
              <h2>
                {app.applicant}
              </h2>

              <p>
                Email: {app.email}
              </p>

              <p>
                Applied For:{" "}
                {app.title}
              </p>

              <p>
                Company:{" "}
                {app.company}
              </p>

              <p>
                Status:
                <strong>
                  {" "}
                  {app.status}
                </strong>
              </p>

              <div style={buttons}>
                <button
                  style={acceptBtn}
                  onClick={() =>
                    updateStatus(
                      index,
                      "Accepted"
                    )
                  }
                >
                  Accept
                </button>

                <button
                  style={rejectBtn}
                  onClick={() =>
                    updateStatus(
                      index,
                      "Rejected"
                    )
                  }
                >
                  Reject
                </button>
              </div>
            </div>
          )
        )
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
  width: "500px",
  background: "white",
  padding: "30px",
  borderRadius: "15px",
  marginTop: "20px",
};

const buttons = {
  display: "flex",
  gap: "15px",
  marginTop: "20px",
};

const acceptBtn = {
  padding: "12px 20px",
  background: "#22c55e",
  color: "white",
  border: "none",
  borderRadius: "8px",
};

const rejectBtn = {
  padding: "12px 20px",
  background: "#ef4444",
  color: "white",
  border: "none",
  borderRadius: "8px",
};

export default Applicants;