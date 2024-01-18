import React, { useContext, useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import TestSeries from "./pages/testseries/TestSeries";
import Courses from "./pages/courses/Courses";
import Login from "./pages/auth/login/Login";
import OTP from "./pages/auth/otp/OTP";
import Referral from "./pages/auth/referral/Referral";
import ResetPassword from "./pages/auth/resetpasword/ResetPassword";
import CourseDetails from "./pages/course_details/CourseDetails";
import TestSeriesDetails from "./pages/testseries/testseriesdetails/TestSeriesDetails";
import PreviousYearPapers from "./pages/previousYearPapers/PreviousYearPapers";
import CurrentAffair from "./pages/currentaffair/CurrentAffair";
import Signup from "./pages/auth/signup/Signup";
import About from "./pages/about/About";
import ContactUs from "./pages/contact_us/ContactUs";
import Blog from "./pages/blog/Blog";
import CarrierWith_Us from "./pages/carrier_with_us/CarrierWith_Us";
import Our_Initiative from "./pages/our_initiative/Our_Initiative";
import Bestselling_Courses from "./pages/bestselling_courses/Bestselling_Courses";
import JustLaunched from "./pages/just_launched/JustLaunched";
import Ssc_Bank_Exams from "./pages/ssc_bank_exams/Ssc_Bank_Exams";
import UPSE_Perlims_Courses from "./pages/other_courses/UPSE_prelims_courses/UPSE_Perlims_Courses";
import Judiciary_Exams from "./pages/other_courses/Judiciary_courses/Judiciary_Exams";
import State_PSC_Courses from "./pages/other_courses/State_PSC_Courses/State_PSC_Courses";
import Terms_Conditions from "./pages/policies/T&C/Terms_Conditions";
import Privacy_Policy from "./pages/policies/privacy_policy/Privacy_Policy";
import R_R_Policy from "./pages/policies/R&R_policy/R_R_Policy";
import CategoryPage from "./pages/category_page/CategoryPage";
import Aos from "aos";
import "aos/dist/aos.css";
import Blogdata from "./pages/blog/Blogdata";
import Exams from "./pages/exams/Exams";
import ExamsDetails from "./pages/exams_details/ExamsDetails";
import OrderFailed from "./pages/payment/OrderFailed";
import OrderSuccess from "./pages/payment/OrderSuccess";
import ViewAll from "./pages/view_all/ViewAll";
import Stream from "./pages/auth/stream/Stream";
import MyCourses from "./pages/after_login/my_courses/MyCourses";
import CourseInfo from "./pages/after_login/course_info/CourseInfo";
import SubjectDetails from "./pages/after_login/course_info/subjects/subject_detail/SubjectDetails";
import LiveLecture from "./pages/after_login/course_info/subjects/live_lectures/LiveLecture";
import QuizDescription from "./pages/after_login/course_info/quizzes/quiz_description/QuizDescription";
import Quizzes from "./pages/after_login/course_info/quizzes/Quizzes";
import QuizPage from "./pages/after_login/course_info/quizzes/quiz_page/QuizPage";
import AfterSubmit from "./pages/after_login/course_info/quizzes/quiz_page/after_submit/AfterSubmit";
import JobPage from "./pages/exams/job_particular_page/JobPage";
import NotFound404 from "./pages/404/NotFound";
import NameUpdate from "./pages/auth/name/NameUpdate";
import TagManager from "react-gtm-module";
import { PdfPreview } from "./PDFViewer";
// import { pdfjs } from "react-pdf";
// import pdfjsWorker from "pdfjs-dist/build/pdf.worker.entry";
import MyProfile from "./pages/my_profile/MyProfile";
import EmptyPurchase from "./pages/empty_purchase/EmptyPurchase";
import MyPurchase from "./pages/my_purchase/MyPurchase";
import CenterDetail from "./pages/home/campus_centers/center_detail_page/CenterDetail";

// pdfjs.GlobalWorkerOptions.workerSrc = pdfjsWorker;

// pdfjs.GlobalWorkerOptions.workerSrc = new URL(
//   "pdfjs-dist/build/pdf.worker.min.js",
//   import.meta.url
// ).toString();

const App = () => {
  const [fromLogin, setFromLogin] = useState(false);
  const l = window.location.pathname;

  useEffect(() => {
    Aos.init({ duration: 1000, once: true });
  }, []);

  useEffect(() => {
    TagManager.initialize({ gtmId: "GTM-TL7L7THB" });
  }, []);

  // console.log(process.env);

  return (
    <>
      {/* <Box sx={{ height: '90vh', flexGrow: 1 }}> */}

      {/* </Box> */}
      <div style={{ width: "100%" }}>
        <Routes>
          <Route exact path="/pdfShow" element={<PdfPreview />} />
          <Route exact path="/login" element={<Login />} />
          <Route exact path="/name" element={<NameUpdate />} />
          <Route exact path="/signup" element={<Signup />} />
          <Route exact path="/otp" element={<OTP />} />
          <Route exact path="/referral" element={<Referral />} />
          <Route exact path="/resetPassword" element={<ResetPassword />} />

          <Route path="/" element={<HomePage />} />
          <Route path="/:slug" element={<CategoryPage />} />
          <Route path="/courses" element={<Courses />} />
          <Route exact path="/testseries" element={<TestSeries />} />
          <Route
            exact
            path="/testseries_details"
            element={<TestSeriesDetails />}
          />
          <Route path="/:categorySlug/:batchSlug" element={<CourseDetails />} />
          <Route path="/pyq" element={<PreviousYearPapers />} />
          <Route path="/current_affair" element={<CurrentAffair />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/contact-us" element={<ContactUs />} />
          {/* <Route path="/blog" element={<Blog />} /> */}
          <Route path="/carrier_with_us" element={<CarrierWith_Us />} />
          <Route path="/our_initiative" element={<Our_Initiative />} />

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
          <Route path="/terms-and-conditions" element={<Terms_Conditions />} />
          <Route path="/privacy-policy" element={<Privacy_Policy />} />
          <Route path="/return_refund_policy" element={<R_R_Policy />} />
          {/* <Route path="/category/:name" element={<CategoryPage />} /> */}
          <Route path="/blog" element={<Exams />} />
          <Route path="/blog/:id" element={<Blogdata />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/exams/:categorySlug/:slug" element={<ExamsDetails />} />
          <Route path="/orderSuccess" element={<OrderSuccess />} />
          <Route path="/orderFailed" element={<OrderFailed />} />
          <Route path="/:slug/view-all" element={<ViewAll />} />
          <Route path="/stream" element={<Stream />} />
          <Route path="/my-courses" element={<MyCourses />} />
          <Route path="/my-courses/:slug" element={<CourseInfo />} />
          <Route path="/subject-details" element={<SubjectDetails />} />
          {/* <Route path="/live-lecture" element={<LiveLecture />} /> */}
          <Route path="/quiz-description" element={<QuizDescription />} />
          <Route path="/quiz-page" element={<QuizPage />} />
          <Route path="/after-submit" element={<AfterSubmit />} />
          <Route path="/404" element={<NotFound404 />} />
          <Route
            path="/live-lecture/:batchSlug/:hashId"
            element={<LiveLecture />}
          />

          <Route path="/exams/:categorySlug" element={<JobPage />} />

          <Route path="/my-profile" element={<MyProfile />} />
          <Route path="/empty-purchase" element={<EmptyPurchase />} />
          <Route path="/my-purchase" element={<MyPurchase />} />
          <Route path="/center-details" element={<CenterDetail />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
