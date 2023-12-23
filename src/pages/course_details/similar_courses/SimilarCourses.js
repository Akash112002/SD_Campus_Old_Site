import React, { useContext, useEffect } from "react";
import "./SimilarCourses.css";
import poster from "../../../assets/poster1.png";
import { LuRadio } from "react-icons/lu";
import { CoursesData } from "../../../context/courses/Courses";
import NotFound from "../../../components/NotFound/NotFound";
import { useNavigate } from "react-router-dom";
import Course_Exam_Box from "../../../components/Course_Exam_Box/Course_Exam_Box";

const SimilarCourses = ({ course }) => {
  const { getCourses, courses } = useContext(CoursesData);
  const navigate = useNavigate();
  const handleCategoryChange = () => {
    getCourses(course);
  };
  // console.log('line38', course)

  useEffect(() => {
    handleCategoryChange();
    getCourses();
  }, [course]);
  return (
    <>
      <div className="similar_courses_wrapper" data-aos="fade-right">
        <h1>
          Similar <span className="primary_color">Courses</span>
        </h1>

        <div>
          <Course_Exam_Box courses={courses} />
        </div>

        <button
          className="explore_courses"
          onClick={() => navigate("/courses")}
        >
          Explore Courses
        </button>
      </div>
    </>
  );
};

export default SimilarCourses;
