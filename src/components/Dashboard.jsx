import { useState } from "react";
import SummaryCards from "./SummaryCards";
import Transactions from "./Transactions";
import Charts from "./Charts";
import Insights from "./Insights";

function Dashboard() {
  const [role, setRole] = useState("viewer");

  const [transactions, setTransactions] = useState([
    { id: 1, date: "2026-04-01", category: "Salary", amount: 50000, type: "income" },
    { id: 2, date: "2026-04-02", category: "Groceries", amount: 2000, type: "expense" },
    { id: 3, date: "2026-04-03", category: "Transport", amount: 1500, type: "expense" },
  ]);

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "auto" }}>
      <h1 style={{ textAlign: "center" }}>Finance Dashboard</h1>

      {/* Role Switch */}
      <div style={{ marginBottom: "20px" }}>
        <label>Select Role: </label>
        <select value={role} onChange={(e) => setRole(e.target.value)} style={{ padding: "5px", borderRadius: "5px" }}>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Summary Cards */}
<div style={{ marginTop: "30px" }}>
  <SummaryCards transactions={transactions} />
</div>

{/* Charts */}
<div style={{ marginTop: "30px" }}>
  <Charts transactions={transactions} />
</div>

{/* Transactions */}
<div style={{ marginTop: "30px" }}>
  <Transactions transactions={transactions} role={role} />
</div>

{/* Insights */}
<div style={{ marginTop: "30px" }}>
  <Insights transactions={transactions} />
</div>
    </div>
  );
}

export default Dashboard;