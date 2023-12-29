import React from "react";
import "./Entrance_Exam.css";
import Wrapper from "../../../components/Wrapper/Wrapper";
import ExamsBox from "../../../components/Exams_Box/ExamsBox";

const Entrance_Exam = () => {
  return (
    <>
      <div className="entrance_exam_wrapper">
        <Wrapper>
          <div className="entrance_exam_container" data-aos="fade-right">
            <h1 className="entrance_exam_title">Entrance Exams</h1>
            <div className="entrance_exam_box">
              <div style={{ width: "100%" }}>
                <ExamsBox />
              </div>

              {/* <div className="right_ssc_exam_box">NEW POSTER LINKS</div> */}
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default Entrance_Exam;
