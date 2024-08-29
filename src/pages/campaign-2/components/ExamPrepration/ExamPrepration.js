import React from "react";
import "./ExamPrepration.css";
import img from "../../../../assets/campaign-2/examprepare.jpg";
import Wrapper from "../../../../components/Wrapper/Wrapper";

const ExamPrepration = () => {
  return (
    <>
      <div className="examprepration-wrapper">
        <Wrapper>
          <div className="examprepration-container">
            <div className="examprepration-left">
              <h1>BPSC Examination Preparation</h1>
              <p>
                At SD Campus, we respect your desire to achieve your goal of
                passing the BPSC (Bihar Public Service Commission) exams such as
                BPSC TRT 4.0 or BPSC 4.0 exams. We offer elaborate and
                systematically planned courses that help you to prepare for BPSC
                and ensure your selection in Bihar civil services. If this is
                your first time or if you merely want to level up your
                preparation, SD Campus is always by your side.
              </p>
              <button>Book Free Demo!</button>
            </div>
            <div className="examprepration-right">
              <img src={img} alt="examprepare" />
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default ExamPrepration;
