import React, { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    setUser(loggedInUser);
    setName(loggedInUser?.name || "");
  }, []);

  const handleUpdate = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUser = { ...user, name, password: password || user.password };
    const newUsers = users.map(u =>
      u.email === updatedUser.email ? updatedUser : u
    );
    localStorage.setItem("users", JSON.stringify(newUsers));
    localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setPassword("");
    alert("Profile updated successfully!");
  };

  if (!user) return null;

  return (
    <div className="card">
      <h3>Profile</h3>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New Password" type="password" />
      <button onClick={handleUpdate}>Update Profile</button>
      <p>Email: {user.email}</p>
      <p>Balance: ₹{user.balance}</p>
    </div>
  );
}
