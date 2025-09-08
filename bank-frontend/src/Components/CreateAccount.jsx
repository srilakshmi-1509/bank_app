import React, { useState } from "react";
 
function CreateAccount() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
 
  const handleCreate = async () => {
    try {
      const res = await fetch("/createAccount", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username}),
      });
      const text = await res.text();
      setMessage(text);
    } catch (err) {
      setMessage("Error: " + err.message);
    }
  };
 
  return (
    <div className="page-content">
      <h2>Create Account</h2>
      <input
        placeholder="Enter Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      /><br/>
      <button onClick={handleCreate}>Create Account</button>
      <p>{message}</p>
    </div>
  );
}
 
export default CreateAccount;