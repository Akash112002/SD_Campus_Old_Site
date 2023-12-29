import React from "react";
import "./TeachersExams.css";
import Wrapper from "../../../components/Wrapper/Wrapper";
import ExamsBox from "../../../components/Exams_Box/ExamsBox";
import LatestArticles from "../../../components/Latest_Articles/LatestArticles";

const TeachersExams = () => {
  return (
    <>
      <div className="teachers_exam_wrapper">
        <Wrapper>
          <div className="teachers_exam_container" data-aos="fade-right">
            <h1 className="teachers_exam_title">Teachers Exams</h1>
            <div className="teacher_exam_box">
              <div style={{ width: "100%" }}>
                <ExamsBox />
              </div>

              <div className="right_teacher_exam_box">
                <LatestArticles />
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default TeachersExams;
