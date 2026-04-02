function SummaryCards({ transactions }) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    
    <div style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        justifyContent: "center"
    }}>
      <div style={{
        marginTop: "30px",
        textAlign: "center",
        background: "#1e293b",
        padding: "15px",
        borderRadius: "10px"
        }}>
        <h3>Income</h3>
        <p>₹{income}</p>
      </div>

      <div style={{
        marginTop: "30px",
        textAlign: "center",
        background: "#1e293b",
        padding: "15px",
        borderRadius: "10px"
        }}>
        <h3>Expense</h3>
        <p>₹{expense}</p>
      </div>

      <div style={{
        marginTop: "30px",
        textAlign: "center",
        background: "#1e293b",
        padding: "15px",
        borderRadius: "10px"
        }}>
        <h3>Balance</h3>
        <p>₹{balance}</p>
      </div>
    </div>
  );
}

export default SummaryCards;