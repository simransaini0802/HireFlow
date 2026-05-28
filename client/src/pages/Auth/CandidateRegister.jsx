import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

const CandidateRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
      role: "candidate",
    });

  // HANDLE INPUTS

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // HANDLE REGISTER

  const handleSubmit = (e) => {
    e.preventDefault();

    // GET OLD USERS

    const oldUsers =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    // CHECK USER EXISTS

    const userExists =
      oldUsers.find(
        (user) =>
          user.email ===
          formData.email
      );

    if (userExists) {
      alert(
        "User already exists ❌"
      );

      return;
    }

    // ADD NEW USER

    oldUsers.push(formData);

    // SAVE USERS

    localStorage.setItem(
      "users",
      JSON.stringify(oldUsers)
    );

    alert(
      "Registration Successful ✅"
    );

    navigate("/candidate-login");
  };

  return (
    <div style={container}>
      <div style={card}>
        <h1 style={title}>
          Candidate Register
        </h1>

        <form
          onSubmit={handleSubmit}
          style={form}
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            style={input}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            onChange={handleChange}
            style={input}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            onChange={handleChange}
            style={input}
            required
          />

          <button style={button}>
            Register
          </button>
        </form>

        <p style={bottomText}>
          Already have account?

          <Link to="/candidate-login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

// STYLES

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background:
    "linear-gradient(to right, #1e3a8a, #2563eb)",
};

const card = {
  width: "400px",
  background: "white",
  padding: "40px",
  borderRadius: "15px",
};

const title = {
  textAlign: "center",
  color: "#2563eb",
};

const form = {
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
  fontSize: "18px",
};

const bottomText = {
  marginTop: "20px",
  textAlign: "center",
};

export default CandidateRegister;