import React, { useState } from "react";
import "./Explore.css";
import "slick-carousel/slick/slick.css";
import common from "../../../assets/common.png";
import banking from "../../../assets/bank.png";
import defence from "../../../assets/defence.png";
import railway from "../../../assets/railway.png";
import teaching from "../../../assets/teaching.png";
import ArrowCircleLeftIcon from "@mui/icons-material/ArrowCircleLeft";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";

const Explore = ({ category, setSelectedCategory, setClicked }) => {
  const [size, setSize] = useState(0);
  const [count, setCount] = useState(6);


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
  ];

  // console.log(count)
  const handleClick = (to) => {
    if (to == 'forward' && count <= category?.length) {
      setSize(size - 200);
      setCount(count + 1)
    }
    else if (to == 'backward' && count > 6) {
      setSize(size + 200);
      setCount(count - 1)
    }
  };
  return (
    <>
      <div className="explore_wrapper" style={{ position: "relative" }}>
        <p>
          Explore <span className="primary_color">Learning</span>
        </p>
        <div>
          <ArrowCircleLeftIcon
            fontSize="large"
            onClick={() => handleClick("backward")}
            className="explore_left_icon"
          />
          <div className="explore_courses_wrapper">
            <div className="explore_courses_container">
              {category?.map((item, index) => (
                <>
                  <div className="explore_box" key={index} onClick={() => {
                    setSelectedCategory(item?.name)
                    setClicked('')
                  }} style={{ translate: `${size}px 0px`, transition: 'all 1s' }}>
                    <img src={item.banner} alt="common" />
                    <p>{item.name}</p>
                  </div>
                </>
              ))}
            </div>
          </div>
          <ArrowCircleRightIcon
            fontSize="large"
            className="explore_right_icon"
            onClick={() => handleClick("forward")}
          />
        </div>
      </div>
    </>
  );
};

export default Explore;
