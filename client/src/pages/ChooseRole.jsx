import { useNavigate } from "react-router-dom";

const ChooseRole = () => {
  const navigate = useNavigate();

  return (
    <div style={container}>
      <div style={card}>
        <h1 style={title}>
          Continue As
        </h1>

        <div style={buttons}>
          <button
            style={candidateBtn}
            onClick={() =>
              navigate(
                "/candidate-login"
              )
            }
          >
            Candidate
          </button>

          <button
            style={recruiterBtn}
            onClick={() =>
              navigate(
                "/recruiter-login"
              )
            }
          >
            Recruiter
          </button>
        </div>
      </div>
    </div>
  );
};

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background:
    "linear-gradient(to right, #0f172a, #2563eb)",
};

const card = {
  width: "500px",
  background: "white",
  padding: "50px",
  borderRadius: "20px",
  textAlign: "center",
};

const title = {
  color: "#2563eb",
  fontSize: "40px",
};

const buttons = {
  display: "flex",
  justifyContent: "center",
  gap: "30px",
  marginTop: "40px",
};

const candidateBtn = {
  padding: "18px 40px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "10px",
};

const recruiterBtn = {
  padding: "18px 40px",
  background: "#0f172a",
  color: "white",
  border: "none",
  borderRadius: "10px",
};

export default ChooseRole;