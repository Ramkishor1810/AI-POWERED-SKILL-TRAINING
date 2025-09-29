import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import backgroundImage from "../assets/plainbg.jpg"; // 🎨 Change to your preferred background

const QuizPage = () => {
  const { courseName, level } = useParams();
  const [quiz, setQuiz] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [incorrectAnswers, setIncorrectAnswers] = useState([]);

  useEffect(() => {
    fetch("/courses.json")
      .then((response) => response.json())
      .then((data) => {
        const formattedCourseName = decodeURIComponent(courseName);
        const formattedLevel = level.toLowerCase();
        if (data[formattedCourseName] && data[formattedCourseName][formattedLevel]) {
          setQuiz(data[formattedCourseName][formattedLevel].quiz || []);
        }
      })
      .catch(() => console.error("Error loading quiz"));
  }, [courseName, level]);

  const handleAnswer = (question, answer) => {
    setUserAnswers({ ...userAnswers, [question]: answer });
  };

  const calculateScore = () => {
    let correctCount = 0;
    let wrongAnswers = [];

    quiz.forEach((q) => {
      if (userAnswers[q.question] === q.answer) {
        correctCount++;
      } else {
        wrongAnswers.push({ question: q.question, correct: q.answer, explanation: q.explanation });
      }
    });

    setScore(correctCount);
    setIncorrectAnswers(wrongAnswers);
  };

  return (
    <div style={{ ...styles.screen, backgroundImage: `url(${backgroundImage})` }}>
      <div style={styles.container}>
        <h1>Quiz for {courseName} - {level}</h1>
        
        {quiz.map((q, index) => (
          <div key={index} style={styles.card}>
            <p style={styles.question}>{index + 1}. {q.question}</p>
            <div style={styles.optionsContainer}>
              {q.options.map((option, i) => (
                <button
                  key={i}
                  style={{
                    ...styles.option,
                    backgroundColor: userAnswers[q.question] === option ? "#FFD700" : "#fff",
                  }}
                  onClick={() => handleAnswer(q.question, option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}

        <button onClick={calculateScore} style={styles.submitButton}>
          ✅ Submit Quiz
        </button>

        {score !== null && (
          <div style={styles.resultContainer}>
            <h2>Your Score: {score}/{quiz.length}</h2>

            {incorrectAnswers.length > 0 && (
              <div style={styles.explanations}>
                <h3>🛑 Explanations for Incorrect Answers:</h3>
                {incorrectAnswers.map((item, i) => (
                  <div key={i} style={styles.explanationBox}>
                    <p><b>❌ Question:</b> {item.question}</p>
                    <p><b>✅ Correct Answer:</b> {item.correct}</p>
                    <p><b>💡 Explanation:</b> {item.explanation}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  screen: {
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
  },
  container: {
    textAlign: "center",
    padding: "40px",
    background: "rgba(255, 255, 255, 0.2)",
    backdropFilter: "blur(10px)",
    borderRadius: "10px",
    color: "white",
    maxWidth: "700px",
    boxShadow: "0px 5px 15px rgba(0,0,0,0.3)",
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "15px",
    boxShadow: "0px 3px 6px rgba(0,0,0,0.1)",
  },
  question: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "black",
  },
  optionsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  option: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    cursor: "pointer",
    fontSize: "16px",
    transition: "0.3s",
  },
  submitButton: {
    marginTop: "20px",
    padding: "12px 24px",
    fontSize: "18px",
    backgroundColor: "#FFD700",
    color: "#000",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
    transition: "0.3s",
  },
  resultContainer: {
    marginTop: "20px",
    background: "rgba(255, 255, 255, 0.3)",
    padding: "15px",
    borderRadius: "8px",
  },
  explanations: {
    textAlign: "left",
    marginTop: "20px",
  },
  explanationBox: {
    background: "rgba(255, 255, 255, 0.3)",
    padding: "10px",
    borderRadius: "5px",
    marginBottom: "10px",
    boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
  },
};

export default QuizPage;
