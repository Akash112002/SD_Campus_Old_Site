import React, { useContext, useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import Footer from "./components/Footer/Footer";
import TestSeries from "./pages/testseries/TestSeries";
import Courses from "./pages/courses/Courses";

import Login from "./pages/auth/login/Login";
import { ClosedCaptionDisabledOutlined } from "@mui/icons-material";
import OTP from "./pages/auth/otp/OTP";
import Referral from "./pages/auth/referral/Referral";
import ResetPassword from "./pages/auth/resetpasword/ResetPassword";
import CourseDetails from "./pages/course_details/CourseDetails";
import TestSeriesDetails from "./pages/testseries/testseriesdetails/TestSeriesDetails";
import { User } from "./context/courses/Courses";
import PreviousYearPapers from "./pages/previousYearPapers/PreviousYearPapers";
import More from "./pages/more/More";
import CurrentAffair from "./pages/currentaffair/CurrentAffair";
import Signup from "./pages/auth/signup/Signup";
// import TestSeriesDetails from "./pages/testseries/testseriesdetails/TestSeriesDetails";
// import { CoursesContext } from './context/courses/Courses'
// const CoursesContext = React.createContext()
const App = () => {
  const [fromLogin, setFromLogin] = useState(false);
  const l = window.location.pathname;

  // console.log(process.env);

  return (
    <>
      <div style={{ width: "100%" }}>
        <Routes>
          <Route exact path="/login" element={<Login />} />
          <Route exact path="/signup" element={<Signup />} />
          <Route exact path="/otp" element={<OTP />} />
          <Route exact path="/referral" element={<Referral />} />
          <Route exact path="/resetPassword" element={<ResetPassword />} />
          <Route exact path="/" element={<HomePage />} />
          <Route exact path="/testseries" element={<TestSeries />} />
          <Route exact path="/testseries_details" element={<TestSeriesDetails />} />
          <Route exact path="/courses" element={<Courses />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/testseries" element={<TestSeries />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses_details/:Id" element={<CourseDetails />} />
          <Route path="/pyq" element={<PreviousYearPapers />} />
          <Route path="/current_affair" element={<CurrentAffair />} />
          <Route path="/more" element={<More />} />

        </Routes>
      </div>
    </>
  );
};

export default App;
