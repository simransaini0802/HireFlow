import { useState } from "react";

const ResumeAssistant = () => {
  const [input, setInput] =
    useState("");

  const [messages, setMessages] =
    useState([]);

  const handleSend = () => {
    if (!input) return;

    // USER MESSAGE

    const userMessage = {
      type: "user",
      text: input,
    };

    // BOT RESPONSE

    let botReply =
      "Add React, Node.js, MongoDB, Express.js, and communication skills to improve your resume.";

    if (
      input.toLowerCase().includes(
        "frontend"
      )
    ) {
      botReply =
        "Add HTML, CSS, JavaScript, React, Tailwind CSS, and UI/UX skills.";
    }

    if (
      input.toLowerCase().includes(
        "backend"
      )
    ) {
      botReply =
        "Add Node.js, Express.js, MongoDB, REST APIs, and JWT Authentication.";
    }

    const botMessage = {
      type: "bot",
      text: botReply,
    };

    setMessages([
      ...messages,
      userMessage,
      botMessage,
    ]);

    setInput("");
  };

  return (
    <div style={container}>
      <h1>Resume Assistant 🤖</h1>

      {/* CHAT BOX */}

      <div style={chatBox}>
        {messages.map(
          (message, index) => (
            <div
              key={index}
              style={{
                ...messageStyle,
                alignSelf:
                  message.type === "user"
                    ? "flex-end"
                    : "flex-start",

                background:
                  message.type === "user"
                    ? "#2563eb"
                    : "#e5e7eb",

                color:
                  message.type === "user"
                    ? "white"
                    : "black",
              }}
            >
              {message.text}
            </div>
          )
        )}
      </div>

      {/* INPUT */}

      <div style={inputContainer}>
        <input
          type="text"
          placeholder="Ask resume suggestions..."
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          style={inputStyle}
        />

        <button
          onClick={handleSend}
          style={button}
        >
          Send
        </button>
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

const chatBox = {
  background: "white",
  height: "500px",
  borderRadius: "15px",
  padding: "20px",
  marginTop: "30px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
  overflowY: "auto",
};

const messageStyle = {
  maxWidth: "60%",
  padding: "15px",
  borderRadius: "12px",
};

const inputContainer = {
  display: "flex",
  marginTop: "20px",
  gap: "10px",
};

const inputStyle = {
  flex: 1,
  padding: "15px",
  borderRadius: "10px",
  border: "1px solid #ddd",
};

const button = {
  padding: "15px 25px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "10px",
};

export default ResumeAssistant;