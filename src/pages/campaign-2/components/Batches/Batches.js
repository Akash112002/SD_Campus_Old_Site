import React from "react";
import "./Bactches.css";
import CourseExamBox from "../../../../components/Course_Exam_Box/Course_Exam_Box";
import Wrapper from "../../../../components/Wrapper/Wrapper";

const Batches = () => {
  return (
    <>
      <div className="batches-wrapper">
        <Wrapper>
          <div className="batches-container">
            <div className="batches-upper">
              <h1>
                <span style={{ color: "var(--campSecondary)" }}>
                  Bihar Civil Services
                </span>{" "}
                Batches
              </h1>
              <button className="laptop-view-btn batch-btn">
                Explore More
              </button>
            </div>
            <div className="batches-lower">
              <CourseExamBox from="campaign2" />
            </div>
            <button className="phone-view-btn ">Explore More</button>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default Batches;
