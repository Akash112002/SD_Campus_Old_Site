import React, { useState } from "react";
import "./Discover.css";
import "slick-carousel/slick/slick.css";
import common from "../../../assets/common.png";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import { NavLink, useNavigate } from "react-router-dom";

const Explore = ({ category, setSelectedCategory, setClicked, title }) => {
  const [size, setSize] = useState(0);
  const [count, setCount] = useState(6);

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
  const navigate = useNavigate()

  return (
    <>
      <div
        className="explore_wrapper"
        style={{ position: "relative" }}
        data-aos="fade-right"
      >
        <div className="explore_heading_arrow_box">
          <p className="explore_heading">
            Discover <span className="primary_color">Learning</span>
          </p>
          <div>
            <KeyboardArrowLeftIcon
              fontSize="large"
              onClick={() => handleClick("backward")}
              className="explore_left_icon"
            />

            <KeyboardArrowRightIcon
              fontSize="large"
              className="explore_right_icon"
              onClick={() => handleClick("forward")}
            />
          </div>
        </div>

        <div>
          <div className="explore_courses_wrapper">
            <div className="explore_courses_container">
              {category?.map((item, index) => (
                <>
                  <div
                    onClick={() => {
                      navigate(
                        `/${item?.slug !== "" ? item?.slug : "category"}`,
                        {
                          state: {
                            name: item?.name,
                            id: item?.id
                          },
                        }
                      );
                    }}
                  >
                    <div
                      className="explore_box"
                      key={index}
                      onClick={() => {
                        setSelectedCategory(item?.name);
                        setClicked("");
                      }}
                      style={{
                        translate: `${size}px 0px`,
                        transition: "all 1s",
                      }}
                    >
                      <img src={item?.banner} alt="common" />
                      <p>{item?.name}</p>
                    </div>
                  </div>
                </>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Explore;
