import React from "react";
import "./India_TopEducators.css";
import poster from "../../../assets/exams.png";

const India_TopEducators = () => {
  return (
    <>
      <div className="india_topeducators_wrapper">
        <h1>
          India's top <span className="primary_color">educators</span> to learn
          from
        </h1>
        <div className="india_top_educators">
          <img src={poster} alt="poster" />
          <img src={poster} alt="poster" />
          <img src={poster} alt="poster" />
          <img src={poster} alt="poster" />
          <img src={poster} alt="poster" />
        </div>
      </div>
    </>
  );
};

export default India_TopEducators;
