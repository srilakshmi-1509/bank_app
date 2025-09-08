import React, { useState } from "react";
 
function Balance() {
  const [accountId, setAccountId] = useState("");
  const [message, setMessage] = useState("");
 
  const handleBalance = async () => {
    // console.log("Checking balance for ID:", id);
    try {
      const res = await fetch(`/balance?id=${accountId}`, {
        method: "GET",
        // headers: { "Content-Type": "application/json" },
        // body: JSON.stringify({ accountId }),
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
      <h2>Check Balance</h2>
      <input
        type="text"
        placeholder="Enter Account ID"
        value={accountId}
        onChange={(e) => setAccountId(e.target.value)}
      /><br/>
      <button onClick={handleBalance}>Check Balance</button>
      {message && <p>{message}</p>}
    </div>
  );
}
 
export default Balance;