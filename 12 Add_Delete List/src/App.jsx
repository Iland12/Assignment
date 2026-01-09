import React, { useState } from "react";
import "./App.css";

function Todo() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");

  const addItem = () => {
    if (text.trim() !== "") {
      setItems([...items, text]);
      setText("");
    }
  };

  const deleteItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  return (
    <div className="todo-container">
      <h2>Mini Todo</h2>
      <input
        type="text"
        value={text}
        placeholder="Enter item"
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={addItem}>Add</button>
      {items.length === 0 ? (
        <p>No items</p>
      ) : (
        <ul>
          {items.map((item, i) => (
            <li key={i}>
              {item} <button onClick={() => deleteItem(i)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Todo;
