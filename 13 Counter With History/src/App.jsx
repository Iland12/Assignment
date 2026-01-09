import React, { useState } from "react";
import "./App.css";

function CounterHistory() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);

  const updateCount = (newCount) => {
    setCount(newCount);
    setHistory((prev) => [newCount, ...prev].slice(0, 5));
  };

  return (
    <div className="counter-history-container">
      <h2>Counter with History</h2>
      <p>Count: {count}</p>
      <div className="buttons">
        <button onClick={() => updateCount(count + 1)}>+</button>
        <button onClick={() => updateCount(count - 1)}>-</button>
        <button onClick={() => updateCount(0)}>Reset</button>
      </div>
      <h3>History (last 5):</h3>
      <ul>
        {history.map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ul>
    </div>
  );
}

export default CounterHistory;
