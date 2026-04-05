import { useState } from "react";
import { transactions } from "../data/mockData";

function TransactionTable({ role }) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  const filteredData = transactions.filter((t) => {
    return (
      (filterType === "all" || t.type === filterType) &&
      t.category.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="mt-5">
      <h4>Transactions</h4>

      {/*  Admin Button */}
      {role === "admin" && (
        <button className="btn btn-primary mb-3">
          + Add Transaction
        </button>
      )}

      {/* Controls */}
      <div className="d-flex gap-3 mb-3">
        <input
          type="text"
          placeholder="Search category..."
          className="form-control"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="form-select"
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* Table */}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount (₹)</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>{t.amount}</td>
              <td>{t.category}</td>
              <td>
                <span
                  className={`badge ${
                    t.type === "income"
                      ? "bg-success"
                      : "bg-danger"
                  }`}
                >
                  {t.type}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Empty state */}
      {filteredData.length === 0 && (
        <p className="text-muted">No transactions found</p>
      )}
    </div>
  );
}

export default TransactionTable;