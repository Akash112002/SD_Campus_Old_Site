import React from "react";
import "./Neet_Exams.css";
import Wrapper from "../../../components/Wrapper/Wrapper";
import ExamsBox from "../../../components/Exams_Box/ExamsBox";

const Neet_Exams = () => {
  return (
    <>
      <div className="neet_exam_wrapper">
        <Wrapper>
          <div className="neet_exam_container" data-aos="fade-right">
            <h1 className="neet_exam_title">Neet Exams</h1>
            <div className="neet_exam_box">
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

export default Neet_Exams;
