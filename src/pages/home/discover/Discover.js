import React, { useState } from "react";
import "./Discover.css";
import "slick-carousel/slick/slick.css";
// import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
// import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import { NavLink, useNavigate } from "react-router-dom";
import course_pic from "../../../assets/bank.png";
import { FaArrowRightLong } from "react-icons/fa6";

const Explore = ({ category, setSelectedCategory, setClicked, title }) => {
  const [size, setSize] = useState(0);
  const [count, setCount] = useState(6);
  const [showAll, setShowAll] = useState(false);

  // console.log(count)

  // const handleClick = (to) => {
  //   if (to == "forward" && count <= category?.length) {
  //     setSize(size - 200);
  //     setCount(count + 1);
  //   } else if (to == "backward" && count > 6) {
  //     setSize(size + 200);
  //     setCount(count - 1);
  //   }
  // };
  console.log("Cat", category);

  const explore_courses = [
    {
      title: "Teachers Exams",
      img: course_pic,
      tag: "BPSC",
    },
    {
      title: "Teachers Exams",
      img: course_pic,
      tag: "BPSC",
    },
    {
      title: "Teachers Exams",
      img: course_pic,
      tag: "BPSC",
    },
    {
      title: "Teachers Exams",
      img: course_pic,
      tag: "BPSC",
    },
  ];

  const navigate = useNavigate();

  return (
    <>
      <div
        className="explore_wrapper"
        style={{ position: "relative" }}
        data-aos="fade-right"
      >
        <div className="explore_heading_arrow_box">
          <p className="explore_heading">
            Explore <span className="primary_color">Courses</span>
          </p>
          {/* <div>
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
          </div> */}
        </div>

        {/* <div className="explore_courses_wrapper">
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
                            id: item?.id,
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
          </div> */}

        <div className="explore_courses_wrapper">
          <div className="explore_course_container">
            {category &&
              category?.map((item, index) => (
                <div className="explore_course_box" key={index}>
                  <div className="explore_course_left">
                    <img src={item?.banner} />
                  </div>
                  <div className="explore_course_right">
                    <h2>{item?.name}</h2>
                    {/* <p>{item.tag}</p> */}
                    <div className="explore_category_btn">
                      <p>Explore Category</p>
                      <FaArrowRightLong className="explore_icon" />
                    </div>
                  </div>
                </div>
              ))}
          </div>

          {!showAll && category?.length > 6 && (
            <div className="course_view_all_btn">
              {" "}
              <button onClick={() => setShowAll(true)}>View All</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Explore;
