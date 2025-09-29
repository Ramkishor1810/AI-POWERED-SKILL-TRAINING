import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import backgroundImage from "../assets/img2.jpg"; // ✅ Set background image

const courses = [
  {
    name: "Web Development",
    image: require("../assets/web-dev.jpg"),
    description:
      "Master the art of web development with hands-on projects. Learn HTML, CSS, JavaScript, React, and backend technologies like Node.js and Express.",
    details:
      "📌 Topics Covered: HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, REST APIs.\n" +
      "⏳ Duration: 3-6 months.",
  },
  {
    name: "Data Science",
    image: require("../assets/datascience.jpg"),
    description:
      "Analyze and visualize data using Python, Pandas, NumPy, and powerful Machine Learning techniques.",
    details:
      "📊 Topics Covered: Python, Pandas, NumPy, Data Visualization, Machine Learning, Deep Learning.\n" +
      "⏳ Duration: 4-8 months.",
  },
  {
    name: "AI & ML",
    image: require("../assets/ai-ml.png"),
    description:
      "Get deep into AI, ML, and Neural Networks. Learn how machines make decisions and build intelligent systems.",
    details:
      "🤖 Topics Covered: AI concepts, Scikit-Learn, TensorFlow, PyTorch, Neural Networks, NLP.\n" +
      "⏳ Duration: 6-12 months.",
  },
  {
    name: "Cybersecurity",
    image: require("../assets/cybersecurity.jpg"),
    description:
      "Protect networks, detect threats, and master ethical hacking techniques to secure applications.",
    details:
      "🔒 Topics Covered: Cryptography, Network Security, Penetration Testing, Malware Analysis.\n" +
      "⏳ Duration: 3-6 months.",
  },
];

const Courses = () => {
  const navigate = useNavigate();
  const [hoveredCourse, setHoveredCourse] = useState(null);

  return (
    <div style={{ ...styles.container, backgroundImage: `url(${backgroundImage})` }}>
      <h1 style={styles.heading}>Explore Our Courses</h1>
      <p style={styles.subtext}>Choose a course and start your learning journey.</p>
      <div style={styles.courseList}>
        {courses.map((course, index) => (
          <div
            key={index}
            style={{
              ...styles.card,
              ...(hoveredCourse === index ? styles.cardHover : {}),
            }}
            onMouseEnter={() => setHoveredCourse(index)}
            onMouseLeave={() => setHoveredCourse(null)}
            onClick={() => navigate(`/course/${course.name}`)}
          >
            <img src={course.image} alt={course.name} style={styles.image} />
            <h2 style={styles.courseName}>{course.name}</h2>
            <p style={styles.description}>{course.description}</p>
            <p style={styles.details}>{course.details}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    minHeight: "100vh",
  },
  heading: { fontSize: "32px", fontWeight: "bold", color: "#fff" },
  subtext: { fontSize: "18px", color: "#ddd", marginBottom: "20px" },
  courseList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
    padding: "20px",
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    cursor: "pointer",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  cardHover: {
    transform: "scale(1.05)", // Slight zoom effect
    boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.2)", // Enhanced shadow
  },
  image: { width: "100%", height: "200px", objectFit: "cover", borderRadius: "8px" },
  courseName: { fontSize: "20px", fontWeight: "bold", color: "#333", marginTop: "10px" },
  description: { fontSize: "16px", color: "#555", marginTop: "10px" },
  details: { fontSize: "14px", color: "#666", marginTop: "10px", whiteSpace: "pre-line" },
};

export default Courses;
