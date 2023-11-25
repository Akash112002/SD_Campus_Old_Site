import React, { useState } from "react";
import "./Explore.css";
import "slick-carousel/slick/slick.css";
import common from "../../../assets/common.png";
import ArrowCircleLeftIcon from "@mui/icons-material/ArrowCircleLeft";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";

const Explore = ({ category, setSelectedCategory, setClicked, title }) => {
  const [size, setSize] = useState(0);
  const [count, setCount] = useState(6);

  const explore_courses = [
    {
      title: "SSC",
      img: common,
      alt: "SSC",
    },
  ];

  // console.log(count)
  const handleClick = (to) => {
    if (to == "forward" && count <= category?.length) {
      setSize(size - 200);
      setCount(count + 1);
    } else if (to == "backward" && count > 6) {
      setSize(size + 200);
      setCount(count - 1);
    }
  };
  return (
    <>
      <div
        className="explore_wrapper"
        style={{ position: "relative" }}
        data-aos="fade-right"
      >
        <p>
          Explore <span className="primary_color">{title}</span>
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
                  <div
                    className="explore_box"
                    key={index}
                    onClick={() => {
                      setSelectedCategory(item?.name);
                      setClicked("");
                    }}
                    style={{ translate: `${size}px 0px`, transition: "all 1s" }}
                  >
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
