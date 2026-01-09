import React, { useState } from "react";
import "./App.css";

function SimpleForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showData, setShowData] = useState(false);
  const data = () => {
    setShowData({
      name: `Name: ${name}`,
      email: `Email: ${email}`,
      password: `Password: ${password}`,
    });
  };
  const reset = () => {
    setName("");
    setEmail("");
    setPassword("");
    setShowData(true);
  };

  return (
    <div className="form">
      <h2>Simple Form</h2>
      <div className="fo">
        <label>Name:</label>
        <input
          id="name"
          type="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="fo">
        <label>Email:</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="fo">
        <label>Password:</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div className="operate">
        <div className="btn" onClick={data}>
          Submit
        </div>
        <div className="btn" onClick={reset}>
          Reset
        </div>
      </div>
      <div className="output">
        <p id="info">Your info</p>
        <p id="data">{showData.name}</p>
        <p id="data">{showData.email}</p>
        <p id="data">{showData.password}</p>
      </div>
    </div>
  );
}
export default SimpleForm;
