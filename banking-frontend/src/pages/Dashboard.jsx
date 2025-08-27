import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <div className="grid">
      <div className="card">
        <h3 className="title">Hello{user?.name ? `, ${user.name}` : ""} 👋</h3>
        <p className="muted">Welcome to your MyBank dashboard.</p>
        <div className="spacer"></div>
        <div className="row" style={{gap:10,flexWrap:'wrap'}}>
          <Link to="/accounts" className="btn">View Accounts</Link>
          <Link to="/deposit" className="btn">Make a Deposit</Link>
          <Link to="/withdraw" className="btn">Withdraw</Link>
          <Link to="/profile" className="btn">Profile</Link>
        </div>
      </div>
      <div className="card">
        <h3 className="title">Quick Tips</h3>
        <ul className="muted">
          <li>Use your card number for deposits/withdrawals.</li>
          <li>Withdraw requires CVV as per backend API.</li>
        </ul>
      </div>
    </div>
  );
}
