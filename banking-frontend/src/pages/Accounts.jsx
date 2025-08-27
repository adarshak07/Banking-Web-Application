import React, { useEffect, useState } from "react";
import api from "../api";

export default function Accounts() {
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    const run = async () => {
      try {
        const { data } = await api.get("/accounts");
        if (data?.success) setItems(data.data || []);
        else setErr("Failed to fetch accounts");
      } catch (e) {
        setErr(e?.response?.data?.errors || e.message);
      }
    };
    run();
  }, []);

  return (
    <div className="card">
      <h3 className="title">Your Accounts</h3>
      {err && <div className="muted" style={{ color: "#fca5a5" }}>{String(err)}</div>}
      {!!items.length ? (
        <table>
          <thead><tr><th>Card Number</th><th>CVV</th><th>Balance</th></tr></thead>
          <tbody>
            {items.map((a, i) => (
              <tr key={i}>
                <td className="card-number">{a.card_number}</td>
                <td>{a.cvv}</td>
                <td>₹ {a.balance?.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <p className="muted">No accounts found.</p>}
    </div>
  );
}
