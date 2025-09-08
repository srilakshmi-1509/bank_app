import React, { useState } from "react";
 
function Deposit() {
  const [accountId, setAccountId] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
 
  const handleDeposit = async () => {
    // console.log("Depositing:", amount, "to ID:", accountId);
    try {
      const res = await fetch("/deposit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountId, amount }),
      });
 
      console.log("Response status:", res.status);
      const text = await res.text();
      // console.log("Response text:", text);
      setMessage(text);
    } catch (err) {
      // console.error("Error:", err);
      setMessage("Error: " + err.message);
    }
  };
 
  return (
    <div className="page-content">
      <h2>Deposit</h2>
      <input
        type="text"
        placeholder="Enter Account ID"
        value={accountId}
        onChange={(e) => setAccountId(e.target.value)}
      /><br/>
      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      /><br/>
      <button onClick={handleDeposit}>Deposit</button>
      {message && <p>{message}</p>}
    </div>
  );
}
 
export default Deposit;