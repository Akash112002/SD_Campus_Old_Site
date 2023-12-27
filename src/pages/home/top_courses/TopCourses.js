import React, { useContext, useEffect, useState } from "react";
import "./TopCourses.css";
import { LuRadio } from "react-icons/lu";
import { NavLink, useNavigate } from "react-router-dom";
import { CoursesData } from "../../../context/courses/Courses";
import NotFound from "../../../components/NotFound/NotFound";
import Course_Exam_Box from "../../../components/Course_Exam_Box/Course_Exam_Box";

const TopCourses = ({
  courses,
  category,
  selectedCategory,
  setSelectedCategory,
  setClicked,
  clicked,
  from,
}) => {
  // console.log(courses)

  const navigate = useNavigate();
  const { getCourses } = useContext(CoursesData);
  const handleCategoryChange = (stream) => {
    getCourses(stream);
  };
  useEffect(() => {
    getCourses(selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <div className="top_courses_wrapper" data-aos="fade-right">
        <h1>
          Latest <span className="primary_color">Competitive Exam </span> Courses{" "}
          {/* <span className="primary_color">Complete Study Material</span> */}
        </h1>

        <div className="courses_names">
          {from !== "courses" && (
            <p
              // key={index}
              style={{
                background:
                  clicked == "All"
                    ? "#9603f2"
                    : selectedCategory == "All"
                      ? "#9603f2"
                      : "white",
                color:
                  clicked == "All"
                    ? "white"
                    : selectedCategory == "All"
                      ? "white"
                      : "black",
              }}
              onClick={() => {
                handleCategoryChange("");
                setClicked("All");
                setSelectedCategory("");
              }}
            >
              All
            </p>
          )}
          {category?.map((item, index) => {
            // console.log(item?.name == selectedCategory)
            let check = false;
            let checkForSamePage = false;
            // checkForSamePage = selectedCategory == '' ? '' : setClicked('')

            check = item?.name == selectedCategory;

            return (
              <p
                key={index}
                style={{
                  background:
                    clicked == item?.id
                      ? "#9603f2"
                      : check
                        ? "#9603f2"
                        : "white",
                  color:
                    clicked == item?.id ? "white" : check ? "white" : "black",
                }}
                onClick={() => {
                  handleCategoryChange(item?.name);
                  setClicked(item?.id);
                  setSelectedCategory("");
                }}
              >
                {item.name}
              </p>
            );
          })}
        </div>
        {/* <NavLink to="/courses_details"> */}

        {/* <div className="courses_and_materials">
          {courses?.data?.length > 0 ? (
            courses?.data?.map((item, index) => {
              // console.log(item)
              return (
                <div
                  className="card"
                  key={index}
                  onClick={() =>
                    navigate(
                      `/${
                        item?.category?.slug !== ""
                          ? item?.category?.slug
                          : "category"
                      }/${
                        item?.batchSlug !== "" ? item?.batchSlug : "batch-name"
                      }`,
                      {
                        state: {
                          id: item?.id,
                        },
                      }
                    )
                  }
                >
                  <span>
                    <LuRadio /> LIVE CLASS
                  </span>
                  <div className="poster">
                    <img
                      src={item.banner}
                      alt="poster"
                      style={{
                        objectFit: "cover",
                        width: "200px",
                        height: "120px",
                        borderRadius: "8px",
                      }}
                    />
                  </div>
                  <div className="description">
                    <h1>
                      {item.batchName?.slice(0, 18)}
                      {item.batchName?.length > 18 ? "..." : ""}
                    </h1>
                    <p> Live Classes </p>
                    <p>
                      {item.language == "enhi"
                        ? "English & Hindi"
                        : item?.language == "en"
                        ? "English"
                        : "Hindi"}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <NotFound title={"Courses"} />
          )}
        </div> */}

        {/* New card design  */}

        <Course_Exam_Box courses={courses} />

        {/* <button
          className="explore_exam"
          onClick={() => window.open("/", "_blank")}
        >
          Load More
        </button> */}
      </div>
    </>
  );
};

export default TopCourses;
