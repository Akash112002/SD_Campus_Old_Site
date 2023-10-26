import React from "react";
import "./Love.css";

const Love = () => {
  const counts = [
    {
      numbers: "1M+",
      sourse: "Happy Students",
    },
    {
      numbers: "31300+",
      sourse: "Video Lectures",
    },
    {
      numbers: "2500+",
      sourse: "Mock Test",
    },
    {
      numbers: "8L+",
      sourse: "Questions",
    },
  ];
  return (
    <>
      <div className="love_wrapper">
        <h1>
          Our <span className="primary_color">Students</span> And{" "}
          <span className="primary_color">Parents</span> Love Us
        </h1>
        <div className="counts_container">
          {counts.map((item, index) => (
            <div className="counts_box" key={index}>
              <h1>{item.numbers}</h1>
              <p>{item.sourse}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Love;
