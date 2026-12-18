import { useState } from 'react';

function TransactionForm({ type, onAddTransaction }) {
  // State to store what the user types into the form inputs
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const isIncome = type === 'income';

  // Labels and text change depending on whether this form is for Income or Expense
  const formHeading = isIncome ? 'Add Income' : 'Add Expense';
  const nameLabel = isIncome ? 'Income Source' : 'Expense Name';
  const namePlaceholder = isIncome
    ? 'e.g., Salary, Freelance'
    : 'e.g., Groceries, Rent';
  const amountLabel = isIncome ? 'Income Amount (₹)' : 'Expense Amount (₹)';
  const buttonText = isIncome ? 'Save Income' : 'Save Expense';

  function handleSubmit(event) {
    // Prevent the browser from reloading the page when the form is submitted
    event.preventDefault();

    const trimmedTitle = title.trim();
    const numericAmount = parseFloat(amount);

    // Simple validation to make sure inputs are valid
    if (!trimmedTitle) {
      setError(`Please enter ${isIncome ? 'an income source' : 'an expense name'}.`);
      return;
    }

    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid amount greater than 0.');
      return;
    }

    // Send the new transaction back up to App.jsx
    onAddTransaction({
      type: type,
      title: trimmedTitle,
      amount: numericAmount,
      date: new Date().toLocaleDateString(),
    });

    // Clear the form inputs and any previous error message
    setTitle('');
    setAmount('');
    setError('');
  }

  return (
    <form
      className={`transaction-form ${isIncome ? 'income-form' : 'expense-form'}`}
      onSubmit={handleSubmit}
    >
      <h2 className="form-title">{formHeading}</h2>

      {error && <p className="error-message">{error}</p>}

      <div className="form-group">
        <label htmlFor={`${type}-title`}>{nameLabel}</label>
        <input
          id={`${type}-title`}
          type="text"
          placeholder={namePlaceholder}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor={`${type}-amount`}>{amountLabel}</label>
        <input
          id={`${type}-amount`}
          type="number"
          step="0.01"
          min="0"
          placeholder="e.g., 5000"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className={`submit-btn ${isIncome ? 'income-btn' : 'expense-btn'}`}
      >
        {buttonText}
      </button>
    </form>
  );
}

export default TransactionForm;
