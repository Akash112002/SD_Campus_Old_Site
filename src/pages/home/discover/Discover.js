import React, { useState } from "react";
import "./Discover.css";
import "slick-carousel/slick/slick.css";
import { FaArrowRightLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const Explore = ({ category }) => {
  const [showAll, setShowAll] = useState(false);

  const navigate = useNavigate();

  const visibleItems = showAll ? category : category?.slice(0, 6);

  const toggleShowAll = () => {
    setShowAll(!showAll);
  };

  return (
    <>
      <div
        className="explore_wrapper"
        style={{ position: "relative" }}
        data-aos="fade-right"
      >
        <div className="explore_heading_arrow_box">
          <p className="explore_heading">
            Explore Exam Categories <br></br>
            <span>
              Students are being prepared for {category?.length} exam categories
              at SD Campus.
            </span>
          </p>
        </div>
        <div className="explore_courses_wrapper">
          <div className="explore_course_container">
            {visibleItems?.map((item, index) => (
              <div className="explore_course_box" key={index}>
                <div className="explore_course_left">
                  <img
                    src={item?.banner}
                    alt={`Course ${index}`}
                    className="course_Img"
                  />
                </div>
                <div className="explore_course_right">
                  <h2>{item?.name}</h2>
                  {/* <span
                    style={{
                      border: "1px solid gray",
                      padding: "5px",
                      width: "3.5rem",
                      borderRadius: "5px",
                    }}
                  >
                    BPSC
                  </span> */}
                  <div className="explore_category_btn">
                    <p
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
                      Explore Category
                    </p>
                    <div className="explore_icon_container">
                      <FaArrowRightLong className="explore_icon" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {category?.length > 6 && (
            <div className="course_view_all_btn">
              <button onClick={toggleShowAll}>
                {showAll
                  ? "View Less"
                  : `View All Categories (${category?.length})`}
              </button>
              <hr className="hr-line"></hr>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Explore;
