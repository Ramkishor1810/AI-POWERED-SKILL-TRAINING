import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import backgroundImage from "../assets/plainbg.jpg";
import htmlImage from "../assets/html.jpeg";
import cssImage from "../assets/css.png";
import jsImage from "../assets/js.jpeg";
import projectImage from "../assets/project.avif";

const CourseDetail = () => {
  const { courseName, level } = useParams();
  const navigate = useNavigate();
  const [courseData, setCourseData] = useState(null);
  const [error, setError] = useState(null);
  const [expandedSections, setExpandedSections] = useState({});
  const [topicsCovered, setTopicsCovered] = useState([]); // ✅ Static Topics Covered

  useEffect(() => {
    fetch("/courses.json")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch course data");
        return response.json();
      })
      .then((data) => {
        const formattedCourseName = decodeURIComponent(courseName);
        const formattedLevel = level.toLowerCase();

        if (data[formattedCourseName] && data[formattedCourseName][formattedLevel]) {
          const course = data[formattedCourseName][formattedLevel];
          setCourseData(course);
          initializeExpandedSections(course.content);
          extractTopicsCovered(course.content); // ✅ Extract topics at first render
        } else {
          setError("Course or Level not found");
        }
      })
      .catch(() => setError("Error loading course details"));
  }, [courseName, level]);

  // ✅ Extract Topics Covered Once
  const extractTopicsCovered = (content) => {
    const topics = content.split("##").slice(1).map((section) => section.split("\n")[0].trim());
    setTopicsCovered(topics);
  };

  const initializeExpandedSections = (content) => {
    const sections = content.split("##").slice(1);
    const initialState = {};
    sections.forEach((section) => {
      const title = section.split("\n")[0].trim();
      initialState[title] = false;
    });
    setExpandedSections(initialState);
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const topicImages = {
    "HTML (HyperText Markup Language)": htmlImage,
    "CSS (Cascading Style Sheets)": cssImage,
    "JavaScript": jsImage,
    "Project Work": projectImage,
  };

  const handleTakeQuiz = () => {
    navigate(`/quiz/${courseName}/${level}`);
  };

  if (error) {
    return <p style={{ color: "red", textAlign: "center", fontSize: "18px" }}>{error}</p>;
  }

  if (!courseData) {
    return <p style={styles.loading}>Loading course details...</p>;
  }

  return (
    <div style={{ ...styles.screen, backgroundImage: `url(${backgroundImage})` }}>
      <div style={styles.container}>
        <h1>{courseData.title}</h1>

        {/* ✅ FIXED: Static Topics Covered Section */}
        <div style={styles.tocContainer}>
          <h3>📌 Topics Covered</h3>
          <ul style={styles.tocList}>
            {topicsCovered.map((topic, index) => (
              <li key={index} style={styles.tocItem}>
                ▶️ {topic}
              </li>
            ))}
          </ul>
        </div>

        {/* ✅ Collapsible Sections (Independent) */}
        {courseData.content.split("##").slice(1).map((section, index) => {
          const [title, ...contentParts] = section.split("\n");
          const content = contentParts.join("\n").trim();
          return (
            <div key={index} style={styles.section}>
              <h3 onClick={() => toggleSection(title)} style={styles.sectionTitle}>
                {expandedSections[title] ? "🔽 " : "▶️ "} {title}
              </h3>
              {expandedSections[title] && (
                <div>
                  {topicImages[title] && (
                    <img src={topicImages[title]} alt={title} style={styles.image} />
                  )}
                  <p style={styles.content}>{content}</p>
                </div>
              )}
            </div>
          );
        })}

        {/* Take Quiz Button */}
        <button onClick={handleTakeQuiz} style={styles.quizButton}>
          📝 Take Quiz
        </button>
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
  tocContainer: {
    background: "rgba(255, 255, 255, 0.3)",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  tocList: {
    listStyle: "none",
    padding: 0,
  },
  tocItem: {
    padding: "5px",
    fontSize: "16px",
  },
  section: {
    textAlign: "left",
    marginBottom: "15px",
  },
  sectionTitle: {
    fontSize: "18px",
    cursor: "pointer",
    background: "rgba(255,255,255,0.2)",
    padding: "10px",
    borderRadius: "5px",
    transition: "0.3s",
  },
  content: {
    fontSize: "16px",
    lineHeight: "1.6",
    padding: "10px",
  },
  image: {
    width: "100%",
    maxWidth: "400px",
    display: "block",
    margin: "10px auto",
    borderRadius: "8px",
  },
  quizButton: {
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
  loading: {
    color: "white",
    fontSize: "20px",
    textAlign: "center",
  },
};

export default CourseDetail;
