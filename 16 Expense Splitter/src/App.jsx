import React, { useState } from "react";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const addExpense = (e) => {
    e.preventDefault();
    if (!title || !amount) return;
    setExpenses([
      ...expenses,
      { id: Date.now(), title, amount: parseFloat(amount) },
    ]);
    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const clearAll = () => {
    setExpenses([]);
  };

  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const largest = expenses.reduce(
    (max, exp) => (exp.amount > max ? exp.amount : max),
    0
  );

  return (
    <div className="app">
      <h1>Expense Splitter</h1>

      <form className="expense-form" onSubmit={addExpense}>
        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add Expense</button>
      </form>

      {expenses.length === 0 ? (
        <p className="no-expenses">No expenses yet</p>
      ) : (
        <>
          <ul className="expense-list">
            {expenses.map((exp) => (
              <li key={exp.id} className="expense-item">
                <span>{exp.title}</span>
                <span>${exp.amount.toFixed(2)}</span>
                <button onClick={() => deleteExpense(exp.id)}>Delete</button>
              </li>
            ))}
          </ul>

          <div className="summary">
            <p>Total Expenses: {expenses.length}</p>
            <p>Total Amount: ${totalAmount.toFixed(2)}</p>
            <p>Largest Expense: ${largest.toFixed(2)}</p>
            <button className="clear-btn" onClick={clearAll}>
              Clear All
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
