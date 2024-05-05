import React from "react";
import "./UGC_Exam.css";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import ugcImg from "../../../../assets/campaign/ugc.png";

const UGC_Exam = () => {
  return (
    <>
      <div className="ugc_net_wrapper">
        <div className="ugc_net_container">
          <div className="ugc_net_left">
            <h1>What is the UGC NET Exam?</h1>
            <p>
              {" "}
              The UGC NET Exam is an important test in India. It is also called
              the National Eligibility Test. This exam is organized twice a
              year, usually in June and December, by the National Testing Agency
              (NTA). The NTA conducts the exam on behalf of the University
              Grants Commission (UGC).
            </p>
            <p>
              The UGC NET Exam is considered a very difficult and prestigious
              exam. It is taken by people who want to become assistant
              professors or seek a Junior Research Fellowship (JRF) in
              universities and other institutions across India.
            </p>
            <p>
              {" "}
              Clearing this exam is crucial for those who wish to pursue a
              career in teaching or research at the university level in India.
              It tests the candidates' knowledge and aptitude in their
              respective subjects, as well as their research abilities.
            </p>

            <button>
              Registor Now <MdOutlineArrowRightAlt className="regis_icon" />
            </button>
          </div>
          <div className="ugc_net_right">
            <img src={ugcImg} alt="ugcImg" />
          </div>
        </div>
      </div>
    </>
  );
};

export default UGC_Exam;
