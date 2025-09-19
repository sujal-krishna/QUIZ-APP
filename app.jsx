import { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Questions array
  const questions = [
    { question: "What is 2 + 2?", options: ["2", "3", "4", "5"], answer: "4" },
    { question: "What is the capital of India?", options: ["Mumbai", "Delhi", "Kolkata", "Chennai"], answer: "Delhi" },
    { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: "Mars" },
    { question: "Which language is used for web apps?", options: ["Python", "JavaScript", "C++", "Java"], answer: "JavaScript" },
    { question: "Which company developed React?", options: ["Google", "Facebook", "Microsoft", "Apple"], answer: "Facebook" },
    { question: "What is 10 x 5?", options: ["50", "15", "100", "25"], answer: "50" },
    { question: "Which is the largest ocean?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: "Pacific" },
    { question: "What is the boiling point of water?", options: ["50°C", "100°C", "200°C", "0°C"], answer: "100°C" },
    { question: "Which is a JavaScript framework?", options: ["React", "Laravel", "Django", "Flask"], answer: "React" },
    { question: "Which is a fruit?", options: ["Carrot", "Potato", "Apple", "Tomato"], answer: "Apple" },
  ];

  // State
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);

  // Timer
  useEffect(() => {
    if (showScore || isSubmitted) return;
    if (timeLeft === 0) {
      setIsSubmitted(true);
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, showScore, isSubmitted]);

  // Handle option selection
  const handleSelectOption = (option) => {
    if (!isSubmitted) setSelectedOption(option);
  };

  // Handle next question
  const handleNextQuestion = () => {
    const nextQ = currentQuestion + 1;
    if (nextQ < questions.length) {
      setCurrentQuestion(nextQ);
      setTimeLeft(30);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setShowScore(true);
    }
  };

  // Update score and correct/incorrect counts
  useEffect(() => {
    if (isSubmitted) {
      if (selectedOption === questions[currentQuestion].answer) {
        setScore(score + 1);
        setCorrectCount(correctCount + 1);
      } else {
        setIncorrectCount(incorrectCount + 1);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSubmitted]);

  // Render
  return (
    <div className="App">
      {/* Header + Logo */}
      <header className="app-header">
        <a href="https://yourhomepage.com" target="_blank" rel="noopener noreferrer">
          <img src="/vite.svg" alt="Logo" className="logo" />
        </a>
        <h1>Timer-Based Quiz App</h1>
      </header>

      {showScore ? (
        <div className="summary">
          <h1>Quiz Finished!</h1>
          <p>Total Questions: {questions.length}</p>
          <p>Correct Answers: {correctCount}</p>
          <p>Incorrect Answers: {incorrectCount}</p>
          <p>Score: {score} / {questions.length}</p>
        </div>
      ) : (
        <>
          <h2>Time Left: {timeLeft}s</h2>
          <h3>{questions[currentQuestion].question}</h3>
          <div>
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelectOption(option)}
                style={{
                  backgroundColor: isSubmitted
                    ? option === questions[currentQuestion].answer
                      ? 'green'
                      : option === selectedOption
                      ? 'red'
                      : '#4caf50'
                    : selectedOption === option
                    ? '#999'
                    : '#4caf50',
                }}
                disabled={isSubmitted}
              >
                {option}
              </button>
            ))}
          </div>

          {/* Submit button */}
          {!isSubmitted && selectedOption && (
            <button className="submit-btn" onClick={() => setIsSubmitted(true)}>
              Submit
            </button>
          )}

          {/* Next button */}
          {isSubmitted && (
            <button className="next-btn" onClick={handleNextQuestion}>
              Next
            </button>
          )}

          <p>Score: {score}</p>
        </>
      )}
    </div>
  );
}

export default App;