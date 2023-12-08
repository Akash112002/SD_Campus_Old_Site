import React from "react";
import "./PoliceExams..css";
import Wrapper from "../../../components/Wrapper/Wrapper";
import ExamsBox from "../../../components/Exams_Box/ExamsBox";

const PoliceExams = () => {
  return (
    <>
      <div className="police_exam_wrapper">
        <Wrapper>
          <div className="police_exam_container" data-aos="fade-right">
            <h1 className="police_exam_title">Police Exams</h1>
            <div className="police_exam_box">
              <div style={{ width: "100%" }}>
                <ExamsBox />
              </div>

              <div className="right_police_exam_box">NEW POSTER LINKS</div>
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default PoliceExams;
