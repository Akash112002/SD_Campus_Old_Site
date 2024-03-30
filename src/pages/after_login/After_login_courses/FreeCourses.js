import React, { useContext, useEffect } from "react";
import Course_Exam_Box from "../../../components/Course_Exam_Box/Course_Exam_Box";
import { CoursesData } from "../../../context/courses/Courses";
import Wrapper from "../../../components/Wrapper/Wrapper";

const FreeCourses = () => {


  const { getFreeCourses, freeCoursesData } = useContext(CoursesData)

 

  useEffect(() => {
    getFreeCourses('', 8)
  }, [])
  return (
    <>
      <div>
        {" "}
        <div className="new_courses_container">
          <Wrapper>
            <Course_Exam_Box
              courses={freeCoursesData}
            // courses={
            //   filter == "all"
            //     ? courses?.data?.batches
            //     : filter == "free"
            //     ? freeCoursesData
            //     : paidCoursesData
            // }
            // slug={slug}
            // from="course"
            />
          </Wrapper>
        </div>
      </div>
    </>
  );
};

export default FreeCourses;
