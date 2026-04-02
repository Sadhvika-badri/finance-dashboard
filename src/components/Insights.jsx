function Insights({ transactions }) {
  const expenses = transactions.filter(t => t.type === "expense");

  let categoryTotals = {};
  expenses.forEach(t => {
    categoryTotals[t.category] =
      (categoryTotals[t.category] || 0) + t.amount;
  });

  let highestCategory = "";
  let max = 0;

  for (let key in categoryTotals) {
    if (categoryTotals[key] > max) {
      max = categoryTotals[key];
      highestCategory = key;
    }
  }

  const totalExpense = expenses.reduce((acc, t) => acc + t.amount, 0);

  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Insights</h3>
      <p>💡 Highest spending: {highestCategory}</p>
      <p>💡 Total expense: ₹{totalExpense}</p>
    </div>
  );
}

export default Insights;