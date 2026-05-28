import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

const RecruiterLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  // HANDLE INPUT

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  // HANDLE LOGIN

  const handleSubmit = (e) => {
    e.preventDefault();

    // GET USERS

    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    // FIND RECRUITER

    const foundUser = users.find(
      (user) =>
        user.email ===
          formData.email &&
        user.password ===
          formData.password &&
        user.role === "recruiter"
    );

    if (foundUser) {
      // SAVE CURRENT USER

      localStorage.setItem(
        "user",
        JSON.stringify(foundUser)
      );

      alert(
        "Recruiter Login Successful ✅"
      );

      navigate(
        "/recruiter/dashboard"
      );
    } else {
      alert(
        "Invalid Credentials ❌"
      );
    }
  };

  return (
    <div style={container}>
      <div style={card}>
        <h1 style={title}>
          Recruiter Login
        </h1>

        <form
          onSubmit={handleSubmit}
          style={form}
        >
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
            Login
          </button>
        </form>

        <p style={bottomText}>
          Don't have account?

          <Link to="/recruiter-register">
            Register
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
    "linear-gradient(to right, #0f172a, #2563eb)",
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
  background: "#0f172a",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "18px",
};

const bottomText = {
  marginTop: "20px",
  textAlign: "center",
};

export default RecruiterLogin;