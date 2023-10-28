import React from "react";
import Navbar from "./components/Navbar/Navbar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import Footer from "./components/Footer/Footer";
import Courses from "./pages/courses/Courses";

const App = () => {
  return (
    <>
      <div style={{ width: "100%" }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<Courses />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
};

export default App;
