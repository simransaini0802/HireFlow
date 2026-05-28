import { useState } from "react";

const Profile = () => {
  // CURRENT USER

  const currentUser = JSON.parse(
    localStorage.getItem("user")
  );

  const [user, setUser] =
    useState(currentUser);

  const [resume, setResume] =
    useState(
      currentUser.resume || ""
    );

  // HANDLE PROFILE IMAGE

  const handleImageChange = (
    e
  ) => {
    const file =
      e.target.files[0];

    const reader =
      new FileReader();

    reader.onloadend = () => {
      const updatedUser = {
        ...user,
        profileImage:
          reader.result,
      };

      setUser(updatedUser);

      // UPDATE CURRENT USER

      localStorage.setItem(
        "user",
        JSON.stringify(
          updatedUser
        )
      );

      // UPDATE USERS ARRAY

      const users =
        JSON.parse(
          localStorage.getItem(
            "users"
          )
        ) || [];

      const updatedUsers =
        users.map((u) =>
          u.email === user.email
            ? updatedUser
            : u
        );

      localStorage.setItem(
        "users",
        JSON.stringify(
          updatedUsers
        )
      );

      alert(
        "Profile Image Updated ✅"
      );
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  // HANDLE RESUME

  const handleResumeUpload = (
    e
  ) => {
    const file =
      e.target.files[0];

    if (file) {
      const updatedUser = {
        ...user,
        resume: file.name,
      };

      setUser(updatedUser);

      setResume(file.name);

      // UPDATE CURRENT USER

      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      // UPDATE USERS ARRAY

      const users =
        JSON.parse(
          localStorage.getItem(
            "users"
          )
        ) || [];

      const updatedUsers =
        users.map((u) =>
          u.email === user.email
            ? updatedUser
            : u
        );

      localStorage.setItem(
        "users",
        JSON.stringify(
          updatedUsers
        )
      );

      alert(
        "Resume Uploaded ✅"
      );
    }
  };

  return (
    <div style={container}>
      <h1>My Profile 👤</h1>

      <div style={card}>
        {/* PROFILE IMAGE */}

        <img
          src={
            user.profileImage ||
            "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          }
          alt="profile"
          style={image}
        />

        {/* USER INFO */}

        <h2>{user.name}</h2>

        <p>{user.email}</p>

        <p>
          Role: {user.role}
        </p>

        {/* IMAGE INPUT */}

        <div style={section}>
          <h3>
            Upload Profile Image
          </h3>

          <input
            type="file"
            accept="image/*"
            onChange={
              handleImageChange
            }
          />
        </div>

        {/* RESUME */}

        <div style={section}>
          <h3>
            Upload Resume 📄
          </h3>

          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={
              handleResumeUpload
            }
          />

          {resume && (
            <p
              style={{
                marginTop: "10px",
              }}
            >
              Uploaded Resume:
              <strong>
                {" "}
                {resume}
              </strong>
            </p>
          )}
        </div>
      </div>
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
  marginTop: "30px",
  boxShadow:
    "0 5px 20px rgba(0,0,0,0.1)",
};

const image = {
  width: "120px",
  height: "120px",
  borderRadius: "50%",
  objectFit: "cover",
  marginBottom: "20px",
};

const section = {
  marginTop: "30px",
};

export default Profile;