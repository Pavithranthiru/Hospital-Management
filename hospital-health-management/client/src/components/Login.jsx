import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api";
import "./login.css";

export default function Login() {
const [email, setEmail] = useState("admin@example.com");
const [password, setPassword] = useState("Admin@123");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const data = await login(email, password);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (e) {
      // show exact backend message if available
      const msg = e?.response?.data?.message || "Login failed";
      setError(msg);
      console.error("Login error:", e?.response?.data || e.message);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Login</h2>
        <p>
          Use: <code>admin@example.com / admin123</code>
        </p>
        <form onSubmit={onSubmit}>
          <div>
            <label>Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <div className="error">{error}</div>}
          <button type="submit">Sign in</button>
        </form>
      </div>
    </div>
  );
}
