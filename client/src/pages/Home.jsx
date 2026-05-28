import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={container}>
      {/* NAVBAR */}

      <nav style={navbar}>
        <h1 style={logo}>
          HireFlow
        </h1>

        <div>
          <Link to="/choose-role">
            <button style={button}>
              Get Started
            </button>
          </Link>
        </div>
      </nav>

      {/* HERO */}

      <div style={hero}>
        <h1 style={title}>
          Find Your Dream Career
        </h1>

        <p style={subtitle}>
          Connect with recruiters and
          opportunities worldwide.
        </p>

        <Link to="/choose-role">
          <button style={heroBtn}>
            Continue
          </button>
        </Link>
      </div>
    </div>
  );
};

const container = {
  minHeight: "100vh",
  background: "#f5f7fb",
};

const navbar = {
  background: "#0f172a",
  padding: "20px 50px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const logo = {
  color: "#38bdf8",
  fontSize: "40px",
};

const button = {
  padding: "12px 25px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
};

const hero = {
  textAlign: "center",
  paddingTop: "180px",
};

const title = {
  fontSize: "70px",
  color: "#2563eb",
};

const subtitle = {
  marginTop: "20px",
  fontSize: "24px",
  color: "#555",
};

const heroBtn = {
  marginTop: "40px",
  padding: "18px 40px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "10px",
  fontSize: "20px",
};

export default Home;