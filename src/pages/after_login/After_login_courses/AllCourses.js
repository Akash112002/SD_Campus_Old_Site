import React, { useContext, useState, useEffect } from "react";
import Course_Exam_Box from "../../../components/Course_Exam_Box/Course_Exam_Box";
import { CoursesData } from "../../../context/courses/Courses";
import Wrapper from "../../../components/Wrapper/Wrapper";
import { useParams } from "react-router-dom";

const AllCourses = () => {
  const { getCourses, courses } = useContext(CoursesData);

  const { slug } = useParams();

  useEffect(() => {
    if (slug) {
      getCourses(slug, 8, "CategoryPage");
    }
  }, [slug]);

  return (
    <>
      <div>
        {" "}
        <div className="new_courses_container">
          <Wrapper>
            <Course_Exam_Box courses={courses?.data?.batches} />
          </Wrapper>
        </div>
      </div>
    </>
  );
};

export default AllCourses;
