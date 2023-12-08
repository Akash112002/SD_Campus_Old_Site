import React from "react";
import "./Exams.css";
import NavBar from "../exams/navbar/NavBar";
import Header from "./header/Header";
import Latest_Articles from "./latest_articles/Latest_Articles";
import TeachersExams from "./teachers_exams/TeachersExams";
import Footer from "../../components/Footer/Footer";
import PoliceExams from "./police_exams/PoliceExams";
import TopCourses from "../home/top_courses/TopCourses";
import Wrapper from "../../components/Wrapper/Wrapper";
import SSC_Exams from "./ssc_exams/SSC_Exams";
import Entrance_Exam from "./entrance_exams/Entrance_Exam";
import Neet_Exams from "./UGC_neet_exams/Neet_Exams";
import Community from "./community/Community";

const Exams = () => {
  return (
    <>
      <NavBar />

      <div>
        <div>
          <Header />
        </div>

        <div>
          <Latest_Articles />
        </div>

        <div>
          <TeachersExams />
        </div>

        <div>
          <PoliceExams />
        </div>

        <div>
          <Wrapper>
            <TopCourses />
          </Wrapper>
        </div>

        <div>
          <SSC_Exams />
        </div>

        <div>
          <Entrance_Exam />
        </div>

        <div>
          <Neet_Exams />
        </div>

        <div>
          <Community />
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Exams;
