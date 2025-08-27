import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/auth/login", { email, password });
      if (data?.success && data?.data?.token) {
        login(data.data.token);
        navigate("/");
      } else {
        setError("Invalid response from server");
      }
    } catch (err) {
      setError(err?.response?.data?.errors || err.message);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 460, margin: "60px auto" }}>
      <h2 className="title">Welcome back</h2>
      <p className="muted">Log in to continue</p>
      <div className="spacer"></div>
      <form onSubmit={onSubmit}>
        <label>Email</label>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" required />
        <div className="spacer"></div>
        <label>Password</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••" required />
        <div className="spacer"></div>
        {error && <div className="muted" style={{ color: "#fca5a5" }}>{String(error)}</div>}
        <div className="spacer"></div>
        <button className="btn primary" type="submit" style={{ width:"100%" }}>Login</button>
      </form>
      <div className="spacer"></div>
      <div className="muted">No account? <Link to="/register">Register</Link></div>
    </div>
  );
}
