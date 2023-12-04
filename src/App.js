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
import { CoursesData, User } from "./context/courses/Courses";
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
import Box from '@mui/material/Box';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import CallIcon from '@mui/icons-material/Call';
import { Button } from "@mui/material";


// import TestSeriesDetails from "./pages/testseries/testseriesdetails/TestSeriesDetails";
// import { CoursesContext } from './context/courses/Courses'
// const CoursesContext = React.createContext()

const App = () => {
  const [fromLogin, setFromLogin] = useState(false);
  const l = window.location.pathname;
  const [phoneNumber, setPhoneNumber] = useState('')
  const { postCTA } = useContext(CoursesData)
  const handleChange = (e) => {
    setPhoneNumber(e.target.value)
  }
  const handleCTA = (e) => {
    postCTA(phoneNumber)
  }
  const actions = [
    {
      icon: <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}><input name="phoneNumber" type="number" placeholder="Enter Number" style={{ paddingLeft: '10px', height: '30px', border: 'none', outline: 'none', borderRadius: '5px', border: '1px solid lightgray' }} onChange={(e) => handleChange(e)} />

        <Button variant="outlined" sx={{ width: '50px', height: '20px' }} onClick={handleCTA}>Submit</Button>
      </div>, name: 'Copy'
    },
    // { icon: <SaveIcon />, name: 'Save' },
    // { icon: <PrintIcon />, name: 'Print' },
    // { icon: <ShareIcon />, name: 'Share' },
  ];

  useEffect(() => {
    Aos.init({ duration: 1000 });
  }, []);

  // console.log(process.env);

  return (
    <>
      {/* <Box sx={{ height: '90vh', flexGrow: 1 }}> */}

      {/* </Box> */}
      <div style={{ width: "100%" }}>
        <SpeedDial
          ariaLabel="SpeedDial basic example"
          sx={{ position: 'absolute', bottom: 16, right: 56 }}
          icon={<CallIcon />}
        >
          {actions.map((action) => (
            <SpeedDialAction
              sx={{ width: '200px', borderRadius: '10px', height: '80px', color: 'transparent', borderRadius: '0px' }}
              key={action.name}
              icon={action.icon}
            // tooltipTitle={action.name}
            />
          ))}
        </SpeedDial>
        <Routes>
          <Route exact path="/login" element={<Login />} />
          <Route exact path="/signup" element={<Signup />} />
          <Route exact path="/otp" element={<OTP />} />
          <Route exact path="/referral" element={<Referral />} />
          <Route exact path="/resetPassword" element={<ResetPassword />} />

          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<Courses />} />
          <Route exact path="/testseries" element={<TestSeries />} />
          <Route
            exact
            path="/testseries_details"
            element={<TestSeriesDetails />}
          />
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
          <Route path="/category/:name" element={<Railway />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
