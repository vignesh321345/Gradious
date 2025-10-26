import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import Deposit from "./Deposit";
import Withdraw from "./Withdraw";
import Profile from "./Profile";
import TransactionHistory from "./TransactionHistory";
import Transfer from "./Transfer";

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-content">
        <Routes>
          <Route path="deposit" element={<Deposit />} />
          <Route path="withdraw" element={<Withdraw />} />
          <Route path="profile" element={<Profile />} />
          <Route path="transactions" element={<TransactionHistory />} />
          <Route path="transfer" element={<Transfer />} />
          <Route path="*" element={<h2>Welcome to your Dashboard</h2>} />
        </Routes>
      </div>
    </div>
  );
}
