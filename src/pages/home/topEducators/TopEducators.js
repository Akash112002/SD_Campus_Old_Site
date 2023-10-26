import React from "react";
import "./TopEducators.css";
import image1 from "../../../assets/image1.png";

const TopEducators = () => {
  const educators = [
    {
      educator_name: "",
      profile: "",
      students_count: "",
      subject: "",
    },
    {
      educator_name: "",
      profile: "",
      students_count: "",
      subject: "",
    },
    {
      educator_name: "",
      profile: "",
      students_count: "",
      subject: "",
    },
    {
      educator_name: "",
      profile: "",
      students_count: "",
      subject: "",
    },
    {
      educator_name: "",
      profile: "",
      students_count: "",
      subject: "",
    },
    {
      educator_name: "",
      profile: "",
      students_count: "",
      subject: "",
    },
  ];
  return (
    <>
      <div className="top_educators_wrapper">
        <h1>
          India's top <span className="primary_color">educators</span> to learn
          from
        </h1>
        <div className="keys">
          <p>Proven history of delivering results</p>
          <p>Mentored past rankers</p>
          <p>Unique style of teaching</p>
        </div>
        <div className="educators">
          <div>
            <img src="" alt="" />
            <div className="details">
              <p></p>
              <p></p>
              <p></p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TopEducators;
