import { useState, useEffect } from "react";
import { transactions } from "../data/mockData";
import SummaryCard from "../components/SummaryCard";
import Charts from "../components/Charts";
import TransactionTable from "../components/TransactionTable";
import RoleSwitcher from "../components/RoleSwitcher";
import Insights from "../components/Insights";

function Dashboard() {

  const [role, setRole] = useState("viewer");
  const [darkMode, setDarkMode] = useState(false);

  //  Apply dark mode to full page
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expense;

  return (
    <div className="container-fluid mt-4">

      {/*  Top Bar */}
      <div className="d-flex justify-content-between align-items-center mb-3">

        {/*  Dark Mode Toggle */}
        <button
          className="btn btn-outline-secondary"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light Mode" : " Dark Mode"}
        </button>

        {/* 👤 Role Switch */}
        <RoleSwitcher role={role} setRole={setRole} />
      </div>

      {/* Title */}
      <h2 className="mb-4 text-center">Dashboard</h2>

      {/* Summary Cards */}
      <div className="row g-3">
        <SummaryCard title="Total Balance" amount={balance} type="balance" />
        <SummaryCard title="Income" amount={income} type="income" />
        <SummaryCard title="Expenses" amount={expense} type="expense" />
      </div>

      {/* Charts */}
      <div className="card p-4 mt-4 shadow-sm">
        <Charts />
      </div>

      {/* Transactions */}
      <div className="card p-4 mt-4 shadow-sm">
        <TransactionTable role={role} />
      </div>
      
      {/* Insights */}
      <div className="card p-4 mt-4 shadow-sm">
        <Insights />
      </div>

    </div>
  );
}

export default Dashboard;