import React from "react";
import { useAuth } from "../AuthContext";

export default function Profile() {
  const { user } = useAuth();
  return (
    <div className="card">
      <h3 className="title">Your Profile</h3>
      {user ? (
        <table>
          <tbody>
            <tr><th>Name</th><td>{user.name}</td></tr>
            <tr><th>Email</th><td>{user.email}</td></tr>
            <tr><th>Phone</th><td>{user.phone}</td></tr>
          </tbody>
        </table>
      ) : <p className="muted">No profile loaded yet.</p>}
    </div>
  );
}
