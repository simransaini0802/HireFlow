import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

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

// STATS

const acceptedJobs =
  myApplications.filter(
    (app) =>
      app.status === "Accepted"
  );

const rejectedJobs =
  myApplications.filter(
    (app) =>
      app.status === "Rejected"
  );


  // LOGOUT

  const logout = () => {
    localStorage.removeItem("user");

    navigate("/candidate-login");
  };

  return (
    <div style={container}>
      {/* SIDEBAR */}

      <div style={sidebar}>
        <h1 style={logo}>
          HireFlow
        </h1>

        <div style={menu}>
          <Link
            style={link}
            to="/candidate/dashboard"
          >
            Dashboard
          </Link>

          <Link
            style={link}
            to="/browse-jobs"
          >
            Browse Jobs
          </Link>

          <Link
            style={link}
            to="/applied-jobs"
          >
            Applied Jobs
          </Link>

          <Link
            style={link}
            to="/profile"
          >
            Profile
          </Link>

          <Link
  style={link}
  to="/resume-assistant"
>
  Resume Assistant
</Link>
        </div>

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
          Welcome, {user.name} 🚀
        </h1>

        <p>
          Candidate Dashboard
        </p>

        {/* STATS */}

        <div style={stats}>
          <div style={statCard}>
           <h2>
  {myApplications.length}
</h2>

            <p>Jobs Applied</p>
          </div>

          <div style={statCard}>
            <h2>
  {acceptedJobs.length}
</h2>

            <p>Accepted</p>
          </div>

          <div style={statCard}>
            <h2>
  {rejectedJobs.length}
</h2>

            <p>Rejected</p>
          </div>
        </div>

        {/* PROFILE */}
<div style={card}>
  <img
    src={
      user.profileImage ||
      "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
    }
    alt="profile"
    style={profileImage}
  />

  <h2>Profile Info</h2>

  <p>
    Name: {user.name}
  </p>

  <p>
    Email: {user.email}
  </p>

  <p>
    Role: {user.role}
  </p>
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
  marginTop: "40px",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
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
};

const main = {
  flex: 1,
  padding: "50px",
  background: "#f5f7fb",
};

const stats = {
  display: "flex",
  gap: "20px",
  marginTop: "40px",
};

const statCard = {
  background: "white",
  padding: "30px",
  borderRadius: "15px",
  width: "200px",
};

const card = {
  width: "350px",
  background: "white",
  padding: "30px",
  borderRadius: "15px",
  marginTop: "40px",
};

const profileImage = {
  width: "120px",
  height: "120px",
  borderRadius: "50%",
  objectFit: "cover",
  marginBottom: "20px",
};
export default Dashboard;