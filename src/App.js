import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import CourseSelection from "./pages/CourseSelection";
import CourseDetail from "./pages/CourseDetail";
import QuizPage from "./pages/QuizPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course/:courseName" element={<CourseSelection />} />
        <Route path="/course/:courseName/:level" element={<CourseDetail />} /> {/* ✅ Correct Route */}
        <Route path="/quiz/:courseName/:level" element={<QuizPage />} />
      </Routes>
    </Router>
  );
}

export default App;
