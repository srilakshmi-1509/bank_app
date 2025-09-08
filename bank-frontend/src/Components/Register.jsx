import { useState } from "react";
 
function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
 
  const handleRegister = async () => {
    try {
      const res = await fetch("/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
 
      // If backend sends plain text
      const text = await res.text();
      setMessage(text);
    } catch (err) {
      setMessage("Error: " + err.message);
    }
  };
 
  return (
     <div className="page-content">
      <h2>Register</h2>
      <input
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      /><br/>
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      /><br/>
      <button onClick={handleRegister}>Register</button>
      <p>{message}</p>
    </div>
  );
}
 
export default Register;
