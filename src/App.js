import React from "react";
import Navbar from "./components/Navbar/Navbar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import Footer from "./components/Footer/Footer";
import TestSeries from "./pages/testseries/TestSeries";

const App = () => {
  return (
    <>
      <div style={{ width: "100%" }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/testseries" element={<TestSeries />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
};

export default App;
