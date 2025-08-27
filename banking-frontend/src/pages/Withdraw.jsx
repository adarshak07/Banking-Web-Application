import React, { useState } from "react";
import api from "../api";

export default function Withdraw() {
  const [card, setCard] = useState("");
  const [cvv, setCvv] = useState("");
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr(""); setMsg("");
    try {
      const { data } = await api.post("/transaction/withdraw", { card_number: card, cvv, amount: Number(amount) });
      if (data?.success) setMsg(`Transaction #${data.data.id} • New balance: ₹ ${data.data.balance}`);
      else setErr("Withdraw failed");
    } catch (e) {
      setErr(e?.response?.data?.errors || e.message);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 520 }}>
      <h3 className="title">Withdraw Funds</h3>
      <form onSubmit={onSubmit}>
        <label>Card Number</label>
        <input value={card} onChange={(e)=>setCard(e.target.value)} placeholder="16-digit card" required />
        <div className="spacer"></div>
        <label>CVV</label>
        <input value={cvv} onChange={(e)=>setCvv(e.target.value)} placeholder="3-digit cvv" required />
        <div className="spacer"></div>
        <label>Amount</label>
        <input type="number" min="0" step="0.01" value={amount} onChange={(e)=>setAmount(e.target.value)} placeholder="500" required />
        <div className="spacer"></div>
        {msg && <div className="pill">{msg}</div>}
        {err && <div className="muted" style={{ color: "#fca5a5" }}>{String(err)}</div>}
        <div className="spacer"></div>
        <button className="btn danger">Withdraw</button>
      </form>
    </div>
  );
}
