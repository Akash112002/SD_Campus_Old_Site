import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import Footer from "./components/Footer/Footer";
import TestSeries from "./pages/testseries/TestSeries";
import Courses from "./pages/courses/Courses";
<<<<<<< HEAD
import Login from "./pages/auth/login/Login";
import { ClosedCaptionDisabledOutlined } from "@mui/icons-material";
import OTP from "./pages/auth/otp/OTP";
import Referral from "./pages/auth/referral/Referral";
import ResetPassword from "./pages/auth/resetpasword/ResetPassword";
=======
import CourseDetails from "./pages/course_details/CourseDetails";
>>>>>>> eed8def667305b0f0ffca041dc453647d1157672

const App = () => {
  const [fromLogin, setFromLogin] = useState(false)
  const l = window.location.pathname




  return (
    <>
      <div style={{ width: "100%" }}>

        <Navbar display={fromLogin} setFromLogin={setFromLogin} fromLogin={fromLogin} />
        <Routes>

          <Route exact path="/login" element={<Login />} />
          <Route exact path="/otp" element={<OTP />} />
          <Route exact path="/referral" element={<Referral />} />
          <Route exact path="/resetPassword" element={<ResetPassword />} />

          <Route exact path="/" element={<HomePage />} />
          <Route exact path="/testseries" element={<TestSeries />} />
          <Route exact path="/courses" element={<Courses />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/testseries" element={<TestSeries />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses_details" element={<CourseDetails />} />
        </Routes>
        <Footer display={fromLogin} />
      </div>
    </>
  );
};

export default App;
