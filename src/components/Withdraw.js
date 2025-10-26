import React, { useState, useEffect } from "react";

export default function Withdraw() {
  const [amount, setAmount] = useState(0);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    setUser(loggedInUser);
  }, []);

  const handleWithdraw = () => {
    if (!amount || amount <= 0) return alert("Enter valid amount!");
    if (user.balance < Number(amount)) return alert("Insufficient balance!");

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUser = { ...user, balance: user.balance - Number(amount) };

    const newUsers = users.map(u =>
      u.email === updatedUser.email ? updatedUser : u
    );
    localStorage.setItem("users", JSON.stringify(newUsers));
    localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));

    const transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    transactions.push({ type: "Withdraw", amount: Number(amount), date: new Date().toLocaleString(), balance: updatedUser.balance });
    localStorage.setItem("transactions", JSON.stringify(transactions));

    setUser(updatedUser);
    alert(`₹${amount} withdrawn successfully!`);
    setAmount(0);
  };

  if (!user) return null;

  return (
    <div className="card">
      <h3>Withdraw Money</h3>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter amount"
      />
      <button onClick={handleWithdraw}>Withdraw</button>
      <p>Current Balance: ₹{user.balance}</p>
    </div>
  );
}
