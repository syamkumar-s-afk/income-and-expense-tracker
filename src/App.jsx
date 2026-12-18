import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard.jsx';
import TransactionForm from './components/TransactionForm.jsx';
import TransactionList from './components/TransactionList.jsx';
import './App.css';

const STORAGE_KEY = 'income-expense-transactions';

function App() {
  // Load saved transactions from localStorage when the app starts
  const [transactions, setTransactions] = useState(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      return savedData ? JSON.parse(savedData) : [];
    } catch {
      return [];
    }
  });

  // Save transactions to localStorage whenever the list changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  // Automatic calculations using the transactions state
  let totalIncome = 0;
  let totalExpenses = 0;

  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].type === 'income') {
      totalIncome += transactions[i].amount;
    } else if (transactions[i].type === 'expense') {
      totalExpenses += transactions[i].amount;
    }
  }

  const remainingBalance = totalIncome - totalExpenses;

  // Add a new income or expense record
  function handleAddTransaction(newTransaction) {
    const transactionWithId = {
      id: Date.now() + Math.random(),
      ...newTransaction,
    };

    // Put the newest transaction at the top of the list
    setTransactions([transactionWithId, ...transactions]);
  }

  // Delete a transaction by its unique id
  function handleDeleteTransaction(id) {
    const updatedTransactions = transactions.filter((item) => item.id !== id);
    setTransactions(updatedTransactions);
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Income &amp; Expense Calculator</h1>
        <p>Track your earnings, spending, and savings in one simple place.</p>
      </header>

      <main className="main-content">
        {/* Dashboard showing Total Income, Total Expenses, Remaining Balance & Savings */}
        <Dashboard
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
          remainingBalance={remainingBalance}
        />

        {/* Two side-by-side forms: one for Income and one for Expenses */}
        <section className="forms-grid" aria-label="Add Transactions">
          <TransactionForm
            type="income"
            onAddTransaction={handleAddTransaction}
          />
          <TransactionForm
            type="expense"
            onAddTransaction={handleAddTransaction}
          />
        </section>

        {/* List of all saved income and expense records */}
        <TransactionList
          transactions={transactions}
          onDeleteTransaction={handleDeleteTransaction}
        />
      </main>
    </div>
  );
}

export default App;
