import React, { useState } from "react";

const ProgressTracking = () => {
  const [progress, setProgress] = useState(20); // Example progress percentage

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Your Progress</h1>
      <div style={styles.progressBar}>
        <div style={{ ...styles.progressFill, width: `${progress}%` }}>{progress}%</div>
      </div>
      <button style={styles.button} onClick={() => setProgress(progress + 10)}>Mark as Completed</button>
    </div>
  );
};

const styles = {
  container: { textAlign: "center", padding: "50px", background: "#f8f9fa", minHeight: "100vh" },
  heading: { fontSize: "24px", fontWeight: "bold", marginBottom: "20px" },
  progressBar: { width: "80%", background: "#ddd", borderRadius: "10px", overflow: "hidden", margin: "0 auto", height: "30px" },
  progressFill: { background: "#28a745", height: "100%", color: "#fff", textAlign: "center", lineHeight: "30px" },
  button: { padding: "10px 20px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", marginTop: "20px" },
};

export default ProgressTracking;
