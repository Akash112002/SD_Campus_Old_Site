import React from "react";
import "./ExamPrepration.css";
import Wrapper from "../../../../components/Wrapper/Wrapper";

const ExamPrepration = ({ data }) => {
  return (
    <>
      <div className="examprepration-wrapper">
        <Wrapper>
          <div className="examprepration-container">
            <div className="examprepration-left">
              <h1>{data?.title}</h1>
              <p>{data?.descrip}</p>
              <button>Book Free Demo!</button>
            </div>
            <div className="examprepration-right">
              <img src={data?.img} alt="examprepare" />
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default ExamPrepration;
