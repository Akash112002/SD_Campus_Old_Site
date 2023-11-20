import React from "react";
import Footer from "../../components/Footer/Footer";
import Wrapper from "../../components/Wrapper/Wrapper";
import Navbar from "../../components/Navbar/Navbar";

const ExamInfo = () => {
  return (
    <>
      <Navbar />
      <div className="exam_info">
        <Wrapper>
          <div className="exam_info_wrapper">
            <h1>EXAM INFO</h1>
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default ExamInfo;
