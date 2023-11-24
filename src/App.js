import React, { useContext, useEffect, useState } from "react";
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
import About from "./pages/about/About";
import ContactUs from "./pages/contact_us/ContactUs";
import Blog from "./pages/blog/Blog";
import CarrierWith_Us from "./pages/carrier_with_us/CarrierWith_Us";
import Our_Initiative from "./pages/our_initiative/Our_Initiative";
import ExamInfo from "./pages/exam_info/ExamInfo";
import Bestselling_Courses from "./pages/bestselling_courses/Bestselling_Courses";
import JustLaunched from "./pages/just_launched/JustLaunched";
import Ssc_Bank_Exams from "./pages/ssc_bank_exams/Ssc_Bank_Exams";
import UPSE_Perlims_Courses from "./pages/other_courses/UPSE_prelims_courses/UPSE_Perlims_Courses";
import Judiciary_Exams from "./pages/other_courses/Judiciary_courses/Judiciary_Exams";
import State_PSC_Courses from "./pages/other_courses/State_PSC_Courses/State_PSC_Courses";
import Terms_Conditions from "./pages/policies/T&C/Terms_Conditions";
import Privacy_Policy from "./pages/policies/privacy_policy/Privacy_Policy";
import R_R_Policy from "./pages/policies/R&R_policy/R_R_Policy";
import Railway from "./pages/dropdown_explore_pages/Railway/Railway";
import Aos from "aos";
import "aos/dist/aos.css";
// import TestSeriesDetails from "./pages/testseries/testseriesdetails/TestSeriesDetails";
// import { CoursesContext } from './context/courses/Courses'
// const CoursesContext = React.createContext()

const App = () => {
  const [fromLogin, setFromLogin] = useState(false);
  const l = window.location.pathname;

  useEffect(() => {
    Aos.init({ duration: 1000 });
  }, []);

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
          <Route
            exact
            path="/testseries_details"
            element={<TestSeriesDetails />}
          />
          <Route exact path="/courses" element={<Courses />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/testseries" element={<TestSeries />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses_details/:Id" element={<CourseDetails />} />
          <Route path="/pyq" element={<PreviousYearPapers />} />
          <Route path="/current_affair" element={<CurrentAffair />} />
          <Route path="/more" element={<More />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact_us" element={<ContactUs />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/carrier_with_us" element={<CarrierWith_Us />} />
          <Route path="/our_initiative" element={<Our_Initiative />} />
          <Route path="/exam_info" element={<ExamInfo />} />
          <Route
            path="/bestselling_courses"
            element={<Bestselling_Courses />}
          />
          <Route path="/just_launched" element={<JustLaunched />} />
          <Route path="/ssc_bank_exams" element={<Ssc_Bank_Exams />} />
          <Route
            path="/UPSE_perlims_exams"
            element={<UPSE_Perlims_Courses />}
          />
          <Route path="/judiciary_exam" element={<Judiciary_Exams />} />
          <Route path="/state_PSC_courses" element={<State_PSC_Courses />} />
          <Route path="/terms_&_conditions" element={<Terms_Conditions />} />
          <Route path="/privacy_policy" element={<Privacy_Policy />} />
          <Route path="/return_refund_policy" element={<R_R_Policy />} />
          <Route path="/railway" element={<Railway />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
