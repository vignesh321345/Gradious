import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = users.find((user) => user.email === email);

    if (userExists) {
      alert("User already exists!");
      return;
    }

    // Add new user
    const newUser = { name, email, password, balance: 0 };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // Save logged in user
    localStorage.setItem("loggedInUser", JSON.stringify(newUser));

    alert("Signup successful! Redirecting to Dashboard...");
    navigate("/dashboard");
  };

  return (
    <div className="container" style={{ textAlign: "center", marginTop: "80px" }}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSignup} style={{ display: "inline-block", textAlign: "left" }}>
        <input
          type="text"
          placeholder="Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />
        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default Signup;
