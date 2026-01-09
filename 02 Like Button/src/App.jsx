import React, { useState } from "react";
import "./App.css";
import img1 from "./img1.png";

function Like_button() {
  const [like, setLike] = useState(false);
  const [text, setText] = useState("Like");
  const handleLike = () => {
    if (like) {
      setLike(false);
      setText("Like");
    } else {
      setLike(true);
      setText("Liked ✅");
    }
  };
  return (
    <div className="container">
      <img src={img1} alt="image" width="300px" height="300px" />
      <figcaption>Handsome</figcaption>
      <div className={`btn ${like ? "liked" : "notLike"}`} onClick={handleLike}>
        {text}
      </div>
    </div>
  );
}
export default Like_button;
