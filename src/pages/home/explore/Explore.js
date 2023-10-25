import React from "react";
import "./Explore.css";
import common from "../../../assets/common.png";
import banking from "../../../assets/bank.png";
import defence from "../../../assets/defence.png";
import railway from "../../../assets/railway.png";
import teaching from "../../../assets/teaching.png";

const Explore = () => {
  const explore_courses = [
    {
      title: "SSC",
      img: common,
      alt: "SSC",
    },
    {
      title: "Railway",
      img: railway,
      alt: "railway",
    },
    {
      title: "CGL",
      img: common,
      alt: "CGL",
    },
    {
      title: "Banking",
      img: banking,
      alt: "banking",
    },
    {
      title: "Defence",
      img: defence,
      alt: "defence",
    },

    {
      title: "Teching Exam",
      img: teaching,
      alt: "teaching",
    },
    {
      title: "CHSL",
      img: common,
      alt: "CHSL",
    },
  ];
  return (
    <>
      <div className="explore_wrapper">
        <p>
          Explore <span style={{ color: "#9603f2" }}>Learning</span>
        </p>
        <div className="explore_courses_container">
          {explore_courses.map((item, index) => (
            <div className="explore_box" key={index}>
              <img src={item.img} alt={item.alt} />
              <p>{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Explore;
