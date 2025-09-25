import React, { useState } from "react";
import Login from "./components/Login";
import LevelSelect from "./components/LevelSelect";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [level, setLevel] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  if (!level) {
    return <LevelSelect onSelectLevel={setLevel} />;
  }

  if (answers.length === 0) {
    return <Quiz level={level} setScore={setScore} setAnswers={setAnswers} />;
  }

  return <Result score={score} answers={answers} />;
}

export default App;
