import React, { useState } from "react";

function Login({ onLogin }) {
  const [userid, setUserid] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userid.endsWith("kcet")) {
      onLogin(userid);
    } else {
      alert("❌ Invalid User. Username must end with 'kcet'");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login</h2>

      {/* Motivational Message */}
      <p style={{ fontSize: "1.2rem", fontWeight: "bold", color: "#004d99", marginBottom: "20px" }}>
        🌟 Keep pushing forward — every step counts!
      </p>

      <form onSubmit={handleSubmit} style={{ display: "inline-block", textAlign: "left" }}>
        <label>User ID:</label>
        <br />
        <input
          type="text"
          placeholder="User ID"
          value={userid}
          onChange={(e) => setUserid(e.target.value)}
          required
          style={{ width: "250px", padding: "8px", marginBottom: "15px", borderRadius: "6px", border: "1px solid #99ccff" }}
        />
        <br />
        <label>Password:</label>
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "250px", padding: "8px", marginBottom: "20px", borderRadius: "6px", border: "1px solid #99ccff" }}
        />
        <br />
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#0066cc",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
