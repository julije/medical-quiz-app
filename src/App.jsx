import { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "What does 'hyper' mean as a medical prefix?",
    options: ["Below normal", "Above normal", "Around", "Without"],
    answer: "Above normal",
  },
  {
    question: "What does 'cardio' refer to?",
    options: ["Lungs", "Brain", "Heart", "Liver"],
    answer: "Heart",
  },
  {
    question: "What does 'osteo' refer to?",
    options: ["Muscle", "Bone", "Skin", "Blood"],
    answer: "Bone",
  },
];

function App() {
  const [screen, setScreen] = useState("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  function handleAnswer(option) {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("result");
    }
  }

  return (
    <div className="container">
      {screen === "start" && (
        <>
          <h1>Medical Terminology Quiz</h1>
          <p>Test your knowledge of medical terms</p>
          <button onClick={() => setScreen("quiz")}>Start Quiz</button>
        </>
      )}

      {screen === "quiz" && (
        <>
          <p>
            Question {currentQuestion + 1} of {questions.length}
          </p>
          <h1>{questions[currentQuestion].question}</h1>
          <div className="options">
            {questions[currentQuestion].options.map((option) => (
              <button key={option} onClick={() => handleAnswer(option)}>
                {option}
              </button>
            ))}
          </div>
        </>
      )}

      {screen === "result" && (
        <>
          <h1>Quiz Complete!</h1>
          <p>
            Your score: {score} / {questions.length}
          </p>
          <button
            onClick={() => {
              setScreen("start");
              setCurrentQuestion(0);
              setScore(0);
            }}
          >
            Play Again
          </button>
        </>
      )}
    </div>
  );
}

export default App;
