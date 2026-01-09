import React, { useState } from "react";
import "./App.css";

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => setCount(count + step);
  const decrement = () => setCount(Math.max(0, count - step));
  const reset = () => {
    setCount(0);
    setStep(1);
  };
  const double = () => setCount(count * 2);

  return (
    <div className="whole">
      <h2>Counter</h2>

      <label>
        Count:
        <input type="number" value={count} readOnly />
      </label>

      <br />

      <label>
        Step:
        <input
          type="number"
          value={step}
          onChange={(e) => setStep(Number(e.target.value) || 1)}
        />
      </label>

      <div className="btn_container">
        <div className="btn" onClick={increment}>
          +
        </div>
        <div className="btn" onClick={decrement}>
          -
        </div>
        <div className="btn" onClick={double}>
          Double
        </div>
        <div className="btn" onClick={reset}>
          Reset
        </div>
      </div>
    </div>
  );
}

export default Counter;
