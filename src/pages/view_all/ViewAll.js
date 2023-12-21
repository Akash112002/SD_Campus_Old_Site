import React, { useContext } from "react";
import "./ViewAll.css";
import Navbar from "../../components/Navbar/Navbar";
import Wrapper from "../../components/Wrapper/Wrapper";
import Footer from "../../components/Footer/Footer";
import Testimonial from "../home/testimonial/Testimonial";
import Faq from "../courses/asked_Ques/Faq";
import { CircularProgress, Stack } from "@mui/material";
import poster1 from "../../assets/category/poster1.png";
import Course_Exam_Box from "../../components/Course_Exam_Box/Course_Exam_Box";
import { CoursesData } from "../../context/courses/Courses";

const ViewAll = () => {
  const { loading } = useContext(CoursesData);
  return (
    <>
      <Navbar />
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
        <div className="railway_wrapper">
          <div className="category_banner">
            {" "}
            <img src={poster1} alt="banner" />
          </div>

          <Wrapper>
            <div className="category_upper_part">
              <p>
                Home {">"} Teaching Exam {" >"}{" "}
                <span className="primary_color">New Courses for You</span>
              </p>

              <div className="search_sort">
                <select id="sort">
                  <option value="">All</option>
                  <option value="freecourses">Free Courses</option>
                  <option value="paidcourses">Paid Courses</option>
                </select>
              </div>
            </div>

            <div className="new_courses_for_you" data-aos="fade-right">
              <div className="category_upper">
                {" "}
                <h2>
                  New Courses <span className="primary_color">For You</span>
                </h2>
                <p>View All</p>
              </div>

              <div className="new_courses_container">
                <Course_Exam_Box />
                <Course_Exam_Box />
                <Course_Exam_Box />
                <Course_Exam_Box />
              </div>

              <div>
                <Testimonial />
              </div>
              <div style={{ marginBottom: "2rem" }}>
                <Faq />
              </div>
            </div>
          </Wrapper>
        </div>
      )}
      <Footer />
    </>
  );
};

export default ViewAll;
