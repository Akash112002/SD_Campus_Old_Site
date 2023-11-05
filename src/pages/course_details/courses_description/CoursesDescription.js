import React from "react";
import "./CoursesDescription.css";

const CoursesDescription = ({ course }) => {
  return (
    <>
      <div className="courses_description_wrapper">
        <h1>Courses Description</h1>
        <p className="course_description">
          {course?.description}
        </p>
      </div>
    </>
  );
};

export default CoursesDescription;
