import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedInUser) navigate("/login");

  return (
    <div className="sidebar">
      <h3>Hello, {loggedInUser?.name}</h3>
      <Link to="/dashboard/deposit">Deposit</Link>
      <Link to="/dashboard/withdraw">Withdraw</Link>
      <Link to="/dashboard/transfer">Transfer</Link>
      <Link to="/dashboard/transactions">Transactions</Link>
      <Link to="/dashboard/profile">Profile</Link>
    </div>
  );
}

export default Sidebar;
