import React, { useState } from "react";
import "./App.css";

function CharCounter() {
  const [text, setText] = useState("");

  const max = 100;

  return (
    <div className="counter-container">
      <h2>Character Counter</h2>
      <textarea
        maxLength={max}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."
      />
      <p>Characters: {text.length}</p>
      <p>Remaining: {max - text.length}</p>
      {text.length >= max && <p className="warning">Limit reached!</p>}
    </div>
  );
}

export default CharCounter;
