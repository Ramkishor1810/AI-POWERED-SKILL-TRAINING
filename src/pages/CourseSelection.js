import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import backgroundImage from "../assets/bgimg.jpg"; // Ensure path is correct

const difficultyLevels = ["basic", "intermediate", "expert"];

const CourseSelection = () => {
  const { courseName } = useParams();
  const navigate = useNavigate();
  const [hoveredButton, setHoveredButton] = useState(null);

  const handleSelection = (level) => {
    navigate(`/course/${courseName}/${level}`);
  };

  return (
    <div style={{ ...styles.screen, backgroundImage: `url(${backgroundImage})` }}>
      <div style={styles.container}>
        <h2 style={styles.heading}>Select Difficulty for {courseName}</h2>
        <div style={styles.buttonContainer}>
          {difficultyLevels.map((level) => (
            <button
              key={level}
              style={{
                ...styles.button,
                ...(hoveredButton === level ? styles.buttonHover : {}),
              }}
              onMouseEnter={() => setHoveredButton(level)}
              onMouseLeave={() => setHoveredButton(null)}
              onClick={() => handleSelection(level)}
            >
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </button>
          ))}
        </div>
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
  },
  container: {
    textAlign: "center",
    padding: "40px",
    backgroundColor: "rgba(0, 0, 0, 0.6)", // Slightly darker for better contrast
    borderRadius: "10px",
    color: "white",
    boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)", // Soft shadow
  },
  heading: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "20px",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    marginTop: "20px",
  },
  button: {
    padding: "12px 24px",
    fontSize: "18px",
    cursor: "pointer",
    borderRadius: "5px",
    border: "2px solid #0ff",
    background: "transparent",
    color: "#0ff",
    textShadow: "0 0 5px #0ff",
    transition: "0.3s ease-in-out",
  },
  buttonHover: {
    boxShadow: "0 0 10px #0ff, 0 0 40px #0ff",
    transform: "scale(1.1)",
    background: "rgba(0, 255, 255, 0.2)", // Light glow effect
  },
};

export default CourseSelection;
