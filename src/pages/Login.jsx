import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./../assets/auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(""); // ✅ Message state
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/tourist/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Logged in successfully!");

        setTimeout(() => {
          navigate("/home");
        }, 1200);
      } else {
        setError(data.message || "Invalid user credentials!");
      }
    } catch (error) {
      setError("⚠️ Server error. Try again later.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {message && <div className="auth-success">{message}</div>}
        {error && <div className="auth-error">{error}</div>}

        <h1>Login</h1>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter your email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Enter your password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
        <p>
          Don't have an account?{" "}
          <Link to="/signup" className="auth-link">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
