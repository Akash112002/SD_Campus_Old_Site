import React, { useContext, useEffect } from "react";
import "./OfferCourses.css";
import { CoursesData } from "../../../../context/courses/Courses";

const OfferCourses = () => {
  const { getCourses, courses } = useContext(CoursesData);

  useEffect(() => {
    getCourses("police-exams");
  }, []);

  console.log("offered courses" + courses);
  return (
    <>
      <div className="offered_course_wrapper">
        {" "}
        <div className="offered_course_container">
          <div className="offered_upper">
            <h1>Our Offered Courses</h1>
            <p style={{ color: "rgba(228, 110, 48, 1)" }}> View All </p>
          </div>

          <div className="offered_courses_wrapper"></div>
        </div>
      </div>
    </>
  );
};

export default OfferCourses;
