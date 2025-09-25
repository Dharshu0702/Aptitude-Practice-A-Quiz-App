import React from "react";

function Result({ score, answers }) {
  return (
    <div style={{ margin: "20px" }}>
      <h2>Result</h2>
      <h3>Your Score: {score} / {answers.length}</h3>
      <h4>Solutions:</h4>
      {answers.map((q, idx) => (
        <div key={idx}>
          <p><b>Q{idx + 1}: {q.question}</b></p>
          <p>Your Answer: {q.userAns || "Not answered"}</p>
          <p>Correct Answer: {q.answer}</p>
          <p>Solution: {q.solution}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Result;
