import React from "react";
import "./SSC_Exams.css";
import Wrapper from "../../../components/Wrapper/Wrapper";
import ExamsBox from "../../../components/Exams_Box/ExamsBox";

const SSC_Exams = () => {
  return (
    <>
      <div className="ssc_exam_wrapper">
        <Wrapper>
          <div className="ssc_exam_container" data-aos="fade-right">
            <h1 className="ssc_exam_title">SSC Exams</h1>
            <div className="ssc_exam_box">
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

export default SSC_Exams;
