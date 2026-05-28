import {
  Link,
  useNavigate,
} from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  // CURRENT USER

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // GET JOBS

const jobs =
  JSON.parse(
    localStorage.getItem("jobs")
  ) || [];

// GET APPLICATIONS

const applications =
  JSON.parse(
    localStorage.getItem(
      "applications"
    )
  ) || [];

// ACCEPTED APPLICATIONS

const acceptedApplications =
  applications.filter(
    (app) =>
      app.status === "Accepted"
  );

  // LOGOUT FUNCTION

  const logout = () => {
    localStorage.removeItem(
      "user"
    );

    alert("Logged Out ✅");

    navigate("/");
  };

  return (
    <div style={container}>
      {/* SIDEBAR */}

      <div style={sidebar}>
        <div>
          <h1 style={logo}>
            HireFlow
          </h1>

          <div style={menu}>
            <Link
              to="/recruiter/dashboard"
              style={link}
            >
              Dashboard
            </Link>

            <Link
              to="/post-job"
              style={link}
            >
              Post Job
            </Link>

            <Link
              to="/manage-jobs"
              style={link}
            >
              Manage Jobs
            </Link>

            <Link
              to="/applicants"
              style={link}
            >
              Applicants
            </Link>
          </div>
        </div>

        {/* LOGOUT BUTTON */}

        <button
          onClick={logout}
          style={logoutBtn}
        >
          Logout
        </button>
      </div>

      {/* MAIN */}

      <div style={main}>
        <h1>
          Recruiter Dashboard 🚀
        </h1>

        {/* PROFILE CARD */}

        <div style={card}>
          <h2>
            Welcome, {user?.name}
          </h2>

          <p>
            Email: {user?.email}
          </p>

          <p>
            Role: {user?.role}
          </p>
        </div>

        {/* STATS */}

        <div style={stats}>
          <div style={statCard}>
            <h2>{jobs.length}</h2>

            <p>Total Jobs</p>
          </div>

          <div style={statCard}>
            <h2>
  {applications.length}
</h2>

            <p>Applications</p>
          </div>

          <div style={statCard}>
            <h2>
  {acceptedApplications.length}
</h2>

            <p>Shortlisted</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// STYLES

const container = {
  display: "flex",
  minHeight: "100vh",
};

const sidebar = {
  width: "250px",
  background: "#0f172a",
  color: "white",
  padding: "30px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

const logo = {
  color: "#38bdf8",
};

const menu = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  marginTop: "40px",
};

const link = {
  color: "white",
  textDecoration: "none",
  fontSize: "18px",
};

const logoutBtn = {
  padding: "15px",
  background: "#ef4444",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const main = {
  flex: 1,
  padding: "50px",
  background: "#f5f7fb",
};

const card = {
  width: "350px",
  background: "white",
  padding: "30px",
  borderRadius: "15px",
  marginTop: "30px",
  boxShadow:
    "0 5px 20px rgba(0,0,0,0.1)",
};

const stats = {
  display: "flex",
  gap: "20px",
  marginTop: "40px",
};

const statCard = {
  width: "220px",
  background: "white",
  padding: "30px",
  borderRadius: "15px",
  textAlign: "center",
  boxShadow:
    "0 5px 20px rgba(0,0,0,0.1)",
};

export default Dashboard;