import { formatCurrency } from './Dashboard.jsx';

function TransactionList({ transactions, onDeleteTransaction }) {
  return (
    <section className="transaction-section" aria-label="Transaction History">
      <div className="section-header">
        <h2>Transaction History</h2>
        <span className="transaction-count">
          {transactions.length} {transactions.length === 1 ? 'record' : 'records'}
        </span>
      </div>

      {transactions.length === 0 ? (
        <p className="empty-message">
          No transactions yet. Add an income or expense above to get started!
        </p>
      ) : (
        <ul className="transaction-list">
          {transactions.map((item) => {
            const isIncome = item.type === 'income';

            return (
              <li
                key={item.id}
                className={`transaction-item ${
                  isIncome ? 'income-item' : 'expense-item'
                }`}
              >
                <div className="transaction-info">
                  <span
                    className={`type-badge ${
                      isIncome ? 'income-badge' : 'expense-badge'
                    }`}
                  >
                    {isIncome ? 'Income' : 'Expense'}
                  </span>
                  <div>
                    <p className="transaction-title">{item.title}</p>
                    <p className="transaction-date">{item.date}</p>
                  </div>
                </div>

                <div className="transaction-actions">
                  <span
                    className={`transaction-amount ${
                      isIncome ? 'income-text' : 'expense-text'
                    }`}
                  >
                    {isIncome ? '+' : '-'}
                    {formatCurrency(item.amount)}
                  </span>
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => onDeleteTransaction(item.id)}
                    aria-label={`Delete ${item.title}`}
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default TransactionList;
