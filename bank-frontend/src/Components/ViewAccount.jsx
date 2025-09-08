import React, { useState } from "react";
 
function ViewAccount() {
  const [accountId, setAccountId] = useState("");
  const [message, setMessage] = useState("");
 
  const handleView = async () => {
    if(!accountId)
    {
      setMessage("pls enter accountID");
    
    return;
  }
    try {
      const res = await fetch(`/viewAccount?id=${accountId}`,
         {
        method: "GET",
        // headers: { "Content-Type": "application/json" },
        // body: JSON.stringify({accoundID:parseInt(accountId,10) }),
      });
 
     
      const text = await res.text();
      setMessage(text);
    } catch (err) {
      
      setMessage("Error: " + err.message);
    }
  };
 
  return (
    <div className="page-content">
      <h2>View Account</h2>
      <input
        type="number"
        placeholder="Enter Account ID"
        value={accountId}
        onChange={(e) => setAccountId(e.target.value)}
      /><br/>
      <button onClick={handleView}>View</button>
      {message && <p>{message}</p>}
    </div>
  );
}
 
export default ViewAccount;
 