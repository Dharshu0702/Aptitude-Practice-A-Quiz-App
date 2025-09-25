import React, { useState } from "react";
import easy from "../questions/easy.json";
import medium from "../questions/medium.json";
import hard from "../questions/hard.json";

function Quiz({ level, setScore, setAnswers }) {
  const [selected, setSelected] = useState({});

  const questions =
    level === "easy" ? easy : level === "medium" ? medium : hard;

  const handleSubmit = () => {
    let score = 0;
    const userAnswers = questions.map((q, idx) => {
      const userAns = selected[idx];
      if (userAns === q.answer) score++;
      return { ...q, userAns };
    });
    setScore(score);
    setAnswers(userAnswers);
  };

  return (
    <div style={{ margin: "20px" }}>
      <h2>{level.toUpperCase()} Quiz</h2>
      {questions.map((q, idx) => (
        <div key={idx} style={{ marginBottom: "20px" }}>
          <h4>{q.question}</h4>
          {q.options.map((opt, i) => (
            <label key={i} style={{ marginRight: "10px" }}>
              <input
                type="radio"
                name={`q-${idx}`}
                onChange={() => setSelected({ ...selected, [idx]: opt })}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default Quiz;
