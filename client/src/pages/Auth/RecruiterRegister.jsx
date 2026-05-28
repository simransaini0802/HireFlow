import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

const RecruiterRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
      role: "recruiter",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const oldUsers =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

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

    oldUsers.push(formData);

    localStorage.setItem(
      "users",
      JSON.stringify(oldUsers)
    );

    alert(
      "Recruiter Registration Successful ✅"
    );

    navigate("/recruiter-login");
  };

  return (
    <div style={container}>
      <div style={card}>
        <h1 style={title}>
          Recruiter Register
        </h1>

        <form
          onSubmit={handleSubmit}
          style={form}
        >
          <input
            type="text"
            name="name"
            placeholder="Company / HR Name"
            onChange={handleChange}
            style={input}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            style={input}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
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

          <Link to="/recruiter-login">
            Login
          </Link>
        </p>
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
};

const bottomText = {
  marginTop: "20px",
  textAlign: "center",
};

export default RecruiterRegister;