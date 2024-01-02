import React, { useContext, useEffect } from "react";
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
import { CoursesData } from "../../context/courses/Courses";
import { CircularProgress } from "@mui/material";

const Exams = () => {

  const { getBlogs, blog, loading, getLatestBlogs , latestBlogs , setSelectedCategory , selectedCategory } = useContext(CoursesData);
  useEffect(() => {
    getBlogs()
    getLatestBlogs()

  }, [])
  // n -
  return (
    <>
      <NavBar />

      {loading ? <div style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}> <CircularProgress /></div> : <div>
        <div>
          {/* <Header /> */}
        </div>

        <div>
          <Latest_Articles blog={latestBlogs} />
        </div>
       
        <div>
          <TeachersExams blog={blog}  selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
        </div>

        <div>
          <PoliceExams  blog={blog} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}/>
        </div>

        <div>
          <Wrapper>
            <TopCourses />
          </Wrapper>
        </div>

        {/* <div>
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
        </div> */}
      </div>}

      <Footer />
    </>
  );
};

export default Exams;
