import React, { useState } from "react";
 
function Withdraw() {
  const [accountId, setAccountId] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
 
  const handleWithdraw = async () => {
    // console.log("Withdrawing:", amount, "from ID:", id);
    try {
      const res = await fetch("/withdraw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountId, amount }),
      });
 
      // console.log("Response status:", res.status);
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
      <h2>Withdraw</h2>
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
      <button onClick={handleWithdraw}>Withdraw</button>
      {message && <p>{message}</p>}
    </div>
  );
}
 
export default Withdraw;