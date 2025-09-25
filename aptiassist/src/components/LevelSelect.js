import React from "react";

function LevelSelect({ onSelectLevel }) {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Select Difficulty</h2>
      <div className="button-group">
        <button onClick={() => onSelectLevel("easy")}>Easy</button>
        <button onClick={() => onSelectLevel("medium")}>Medium</button>
        <button onClick={() => onSelectLevel("hard")}>Hard</button>
      </div>

      
    </div>
  );
}

export default LevelSelect;
