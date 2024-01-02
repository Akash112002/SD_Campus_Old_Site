import React, { useContext, useEffect } from "react";
import "./Exams.css";
import NavBar from "../exams/navbar/NavBar";
import Header from "./header/Header";
import Latest_Articles from "./latest_articles/Latest_Articles";
import Footer from "../../components/Footer/Footer";
import PoliceExams from "./police_exams/PoliceExams";
import TopCourses from "../home/top_courses/TopCourses";
import Wrapper from "../../components/Wrapper/Wrapper";
import { CoursesData } from "../../context/courses/Courses";
import { CircularProgress } from "@mui/material";
import ExamsBox from "../../components/Exams_Box/ExamsBox";
import LatestArticles from "../../components/Latest_Articles/LatestArticles";
import BookCounselling from "../../components/Book_Counseling/BookCounseling";

const Exams = () => {
  const {
    getBlogs,
    blog,
    loading,
    getLatestBlogs,
    latestBlogs,
    setSelectedCategory,
    selectedCategory,
    courses,
  } = useContext(CoursesData);

  useEffect(() => {
    getBlogs();
    getLatestBlogs();
  }, []);
  // n -
  return (
    <>
      <NavBar />

      {loading ? (
        <div
          style={{
            minHeight: "90vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {" "}
          <CircularProgress />
        </div>
      ) : (
        <div>
          <div>{/* <Header /> */}</div>

          <div>
            <Latest_Articles blog={latestBlogs} />
          </div>

          <Wrapper>
            <div className="teachers_exam">
              <div className="exam_box_div">
                {" "}
                <ExamsBox
                  title="Teachers Exams"
                  blog={blog}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                />
              </div>

              <div className="right_teacher_exam_box">
                <LatestArticles />
              </div>
            </div>
          </Wrapper>

          <Wrapper>
            <div className="police_exams">
              <div className="police_exam_div">
                <ExamsBox
                  title="Police Exams"
                  blog={blog}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                />
              </div>

              <div className="right_police_exam_box">
                <BookCounselling />
              </div>
            </div>
          </Wrapper>

          <div className="exams_top_courses">
            <Wrapper>
              <TopCourses courses={courses} />
            </Wrapper>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Exams;
