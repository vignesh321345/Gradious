import React, { useEffect, useState } from "react";

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const allTransactions = JSON.parse(localStorage.getItem("transactions")) || [];
    setTransactions(allTransactions);
  }, []);

  return (
    <div className="card">
      <h3>Transaction History</h3>
      {transactions.length === 0 ? (
        <p>No transactions yet</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t, index) => (
              <tr key={index}>
                <td>{t.date}</td>
                <td>{t.type}</td>
                <td>₹{t.amount}</td>
                <td>₹{t.balance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
