import React, { useState, useEffect } from "react";

export default function Deposit() {
  const [amount, setAmount] = useState(0);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    setUser(loggedInUser);
  }, []);

  const handleDeposit = () => {
    if (!amount || amount <= 0) return alert("Enter valid amount!");
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUser = { ...user, balance: user.balance + Number(amount) };
    
    const newUsers = users.map(u =>
      u.email === updatedUser.email ? updatedUser : u
    );
    localStorage.setItem("users", JSON.stringify(newUsers));
    localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));

    // Add transaction
    const transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    transactions.push({ type: "Deposit", amount: Number(amount), date: new Date().toLocaleString(), balance: updatedUser.balance });
    localStorage.setItem("transactions", JSON.stringify(transactions));

    setUser(updatedUser);
    alert(`₹${amount} deposited successfully!`);
    setAmount(0);
  };

  if (!user) return null;

  return (
    <div className="card">
      <h3>Deposit Money</h3>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter amount"
      />
      <button onClick={handleDeposit}>Deposit</button>
      <p>Current Balance: ₹{user.balance}</p>
    </div>
  );
}
