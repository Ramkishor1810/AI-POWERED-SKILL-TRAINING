import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import backgroundImage from "../assets/home-bg.jpg"; // Import the background image

const Dashboard = () => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>AI-Powered Skill Training</h1>
      <p style={styles.subtext}>
        Enhance your skills with cutting-edge courses in Web Development, Data Science, AI & ML, and Cybersecurity.
      </p>
      <button
        onClick={() => navigate("/courses")}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          ...styles.button,
          ...(isHovered ? styles.buttonHover : {}),
        }}
      >
        View Courses
      </button>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "100px",
    height: "100vh",
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: "#fff",
  },
  heading: {
    fontSize: "2.5rem",
    fontWeight: "bold",
  },
  subtext: {
    fontSize: "1.2rem",
    maxWidth: "600px",
    margin: "20px auto",
  },
  button: {
    padding: "20px 55px",
    fontSize: "1.2rem",
    background: "rgba(255, 255, 255, 0.2)",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    backdropFilter: "blur(15px)",
    webkitBackdropFilter: "blur(15px)",
    color: "#fff",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s ease-in-out",
    boxShadow: "0 5px 15px rgba(200, 200, 255, 0.3)",
  },
  buttonHover: {
    boxShadow: "0 8px 20px rgba(200, 200, 255, 0.5)",
    transform: "scale(1.05)",
  },
};

export default Dashboard;
