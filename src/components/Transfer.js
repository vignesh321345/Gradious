import React, { useState, useEffect } from "react";

export default function Transfer() {
  const [recipientEmail, setRecipientEmail] = useState("");
  const [amount, setAmount] = useState(0);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    setUser(loggedInUser);
  }, []);

  const handleTransfer = () => {
    if (!amount || amount <= 0) return alert("Enter valid amount!");
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const recipient = users.find(u => u.email === recipientEmail);
    if (!recipient) return alert("Recipient not found!");
    if (user.balance < Number(amount)) return alert("Insufficient balance!");

    const updatedUser = { ...user, balance: user.balance - Number(amount) };
    const updatedRecipient = { ...recipient, balance: recipient.balance + Number(amount) };

    const newUsers = users.map(u => {
      if (u.email === updatedUser.email) return updatedUser;
      if (u.email === updatedRecipient.email) return updatedRecipient;
      return u;
    });

    localStorage.setItem("users", JSON.stringify(newUsers));
    localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));

    const transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    transactions.push({ type: "Transfer Sent", amount: Number(amount), to: recipient.email, date: new Date().toLocaleString(), balance: updatedUser.balance });
    transactions.push({ type: "Transfer Received", amount: Number(amount), from: user.email, date: new Date().toLocaleString(), balance: updatedRecipient.balance });
    localStorage.setItem("transactions", JSON.stringify(transactions));

    setUser(updatedUser);
    setAmount(0);
    setRecipientEmail("");
    alert(`₹${amount} sent to ${recipientEmail} successfully!`);
  };

  if (!user) return null;

  return (
    <div className="card">
      <h3>Quick Transfer</h3>
      <input value={recipientEmail} onChange={(e) => setRecipientEmail(e.target.value)} placeholder="Recipient Email" />
      <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount" type="number" />
      <button onClick={handleTransfer}>Send Money</button>
    </div>
  );
}
