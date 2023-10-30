import React from "react";
import Navbar from "./components/Navbar/Navbar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import Footer from "./components/Footer/Footer";
import TestSeries from "./pages/testseries/TestSeries";
import Courses from "./pages/courses/Courses";
import CourseDetails from "./pages/course_details/CourseDetails";

const App = () => {
  return (
    <>
      <div style={{ width: "100%" }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/testseries" element={<TestSeries />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses_details" element={<CourseDetails />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
};

export default App;
