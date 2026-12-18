// Helper function to format numbers in Indian Rupees (e.g., ₹1,25,000.00 or -₹500.00)
export function formatCurrency(amount) {
  const isNegative = amount < 0;
  const formattedNumber = Math.abs(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return isNegative ? `-₹${formattedNumber}` : `₹${formattedNumber}`;
}

function Dashboard({ totalIncome, totalExpenses, remainingBalance }) {
  // Savings is the positive money left over after expenses
  const savings = remainingBalance > 0 ? remainingBalance : 0;

  // Calculate what percentage of income was saved
  const savingsPercentage =
    totalIncome > 0 && remainingBalance > 0
      ? ((remainingBalance / totalIncome) * 100).toFixed(1)
      : 0;

  return (
    <section className="dashboard" aria-label="Financial Summary">
      {/* Green Card: Total Income */}
      <div className="summary-card income-card">
        <p className="card-label">Total Income</p>
        <h2 className="card-amount">{formatCurrency(totalIncome)}</h2>
        <p className="card-subtext">Money earned</p>
      </div>

      {/* Red Card: Total Expenses */}
      <div className="summary-card expense-card">
        <p className="card-label">Total Expenses</p>
        <h2 className="card-amount">{formatCurrency(totalExpenses)}</h2>
        <p className="card-subtext">Money spent</p>
      </div>

      {/* Blue Card: Remaining Balance & Savings */}
      <div className="summary-card balance-card">
        <p className="card-label">Remaining Balance</p>
        <h2 className="card-amount">{formatCurrency(remainingBalance)}</h2>
        <p className="card-subtext savings-badge">
          {remainingBalance < 0
            ? `Savings: ₹0.00 (Over budget by ${formatCurrency(Math.abs(remainingBalance))})`
            : totalIncome > 0
              ? `Savings: ${formatCurrency(savings)} (${savingsPercentage}% saved)`
              : 'Savings: ₹0.00'}
        </p>
      </div>
    </section>
  );
}

export default Dashboard;
