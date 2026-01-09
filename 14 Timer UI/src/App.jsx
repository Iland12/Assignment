import React, { useState } from "react";
import "./App.css";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  return (
    <div className="timer-container">
      <h2>Manual Timer</h2>
      <p>Seconds: {seconds}</p>
      <div className="timer-buttons">
        <button onClick={() => setSeconds(seconds + 1)}>+1</button>
        <button onClick={() => setSeconds(seconds - 1)}>-1</button>
        <button onClick={() => setSeconds(0)}>Reset</button>
      </div>
    </div>
  );
}

export default Timer;
