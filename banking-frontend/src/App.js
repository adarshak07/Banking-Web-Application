import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContext";
import ProtectedRoute from "./ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Deposit from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import Profile from "./pages/Profile";
import Accounts from "./pages/Accounts";

function Nav() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="nav">
      <div className="row">
        <div className="brand">🏦 MyBank</div>
        {token && (
          <div className="row" style={{ gap: 10, marginLeft: 16 }}>
            <Link to="/" className="btn">Home</Link>
            <Link to="/accounts" className="btn">Accounts</Link>
            <Link to="/deposit" className="btn">Deposit</Link>
            <Link to="/withdraw" className="btn">Withdraw</Link>
            <Link to="/profile" className="btn">Profile</Link>
          </div>
        )}
      </div>
      <div>
        {token ? (
          <button className="btn danger" onClick={() => { logout(); navigate("/login"); }}>Logout</button>
        ) : (
          <div className="row" style={{ gap: 10 }}>
            <Link to="/login" className="btn">Login</Link>
            <Link to="/register" className="btn primary">Register</Link>
          </div>
        )}
      </div>
    </div>
  );
}

function AppShell() {
  const { token, setUser } = useAuth();
  useEffect(() => {
    // fetch profile on load when token is present
    const fetchProfile = async () => {
      if (!token) return;
      try {
        const res = await fetch((process.env.REACT_APP_BACKEND_URL || '') + '/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const json = await res.json();
        if (json?.success) setUser(json.data);
      } catch (e) {}
    };
    fetchProfile();
  }, [token, setUser]);

  return (
    <div className="container">
      <Nav />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/accounts" element={<ProtectedRoute><Accounts /></ProtectedRoute>} />
        <Route path="/deposit" element={<ProtectedRoute><Deposit /></ProtectedRoute>} />
        <Route path="/withdraw" element={<ProtectedRoute><Withdraw /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </BrowserRouter>
  );
}
