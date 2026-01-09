import React, { useState } from "react";
import "./App.css";

function Tabs() {
  const [activeTab, setActiveTab] = useState("Home");

  const renderContent = () => {
    if (activeTab === "Home") return <p>Welcome to Home Page!</p>;
    if (activeTab === "About") return <p>About Us Content</p>;
    if (activeTab === "Contact") return <p>Contact Information</p>;
  };

  return (
    <div className="tabs-container">
      <div className="tabs">
        {["Home", "About", "Contact"].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="tab-content">{renderContent()}</div>
    </div>
  );
}

export default Tabs;
