import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/auth/register", { name, phone, email, password });
      if (data?.success) {
        navigate("/login");
      } else {
        setError("Registration failed");
      }
    } catch (err) {
      setError(err?.response?.data?.errors || err.message);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 520, margin: "60px auto" }}>
      <h2 className="title">Create your account</h2>
      <p className="muted">Sign up to start banking</p>
      <div className="spacer"></div>
      <form onSubmit={onSubmit}>
        <label>Name</label>
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your Name" required />
        <div className="spacer"></div>
        <label>Phone</label>
        <input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="9876543210" required />
        <div className="spacer"></div>
        <label>Email</label>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" required />
        <div className="spacer"></div>
        <label>Password</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Min 5 characters" required />
        <div className="spacer"></div>
        {error && <div className="muted" style={{ color: "#fca5a5" }}>{String(error)}</div>}
        <div className="spacer"></div>
        <button className="btn primary" type="submit" style={{ width:"100%" }}>Register</button>
      </form>
      <div className="spacer"></div>
      <div className="muted">Already have an account? <Link to="/login">Login</Link></div>
    </div>
  );
}
