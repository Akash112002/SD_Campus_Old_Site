import React from "react";
import "./CoursesDescription.css";

const CoursesDescription = ({ course }) => {
  const strippedString = course?.description.replace(/(<([^>]+)>)/gi, "");

  return (
    <>
      <div className="courses_description_wrapper" data-aos="fade-right">
        <h1>Courses Description</h1>
        <div
          className="course_description"
          dangerouslySetInnerHTML={{ __html: course?.description }}
        />
        {/* <p className="course_description">{strippedString}</p> */}
      </div>
    </>
  );
};

export default CoursesDescription;
