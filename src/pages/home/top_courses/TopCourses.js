import React, { useContext, useEffect, useState } from "react";
import "./TopCourses.css";
import poster from "../../../assets/poster1.png";
import { LuRadio } from "react-icons/lu";
import { NavLink, useNavigate } from "react-router-dom";
import { CoursesData } from "../../../context/courses/Courses";
import NotFound from "../../../components/NotFound/NotFound";
const TopCourses = ({
  courses,
  category,
  selectedCategory,
  setSelectedCategory,
  setClicked,
  clicked,
}) => {
  // console.log(courses)
  const top_courses_names = [
    {
      title: "SSC Super Pack",
    },
    {
      title: "Railway",
    },
    {
      title: "UPSC CSE",
    },
    {
      title: "BPSE",
    },
    {
      title: "AE & JE - Civil",
    },
    {
      title: "SSC CGL",
    },
    {
      title: "SSC MTS",
    },

    {
      title: "SSC GD",
    },
    {
      title: "AE & JE - Civil",
    },
    {
      title: "SSC CGL",
    },
    {
      title: "AE & JE - Civil",
    },
    {
      title: "SSC CGL",
    },
  ];

  const top_courses = [
    {
      course_name: "SSC Foundation Mastery",
      counts: "150 Live classes",
      language: "Hinglish",
      img: poster,
      alt: "poster",
      path: "/courses_details",
    },
    {
      course_name: "SSC Super Pack",
      counts: "150 Live classes",
      language: "Hinglish",
      img: poster,
      alt: "poster",
    },
    {
      course_name: "SSC Super Pack",
      counts: "150 Live classes",
      language: "Hinglish",
      img: poster,
      alt: "poster",
    },
    {
      course_name: "SSC Super Pack",
      counts: "150 Live classes",
      language: "Hinglish",
      img: poster,
      alt: "poster",
    },
    {
      course_name: "SSC Super Pack",
      counts: "150 Live classes",
      language: "Hinglish",
      img: poster,
      alt: "poster",
    },
    {
      course_name: "SSC Super Pack",
      counts: "150 Live classes",
      language: "Hinglish",
      img: poster,
      alt: "poster",
    },
  ];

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
      <div className="top_courses_wrapper">
        <h1>
          Top <span className="primary_color">Courses</span> and Complete{" "}
          <span className="primary_color">Study Material</span> Included
        </h1>

        <div className="courses_names">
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
        <div className="courses_and_materials">
          {courses?.data?.length > 0 ? (
            courses?.data?.map((item, index) => (
              <div
                className="card"
                key={index}
                onClick={() => navigate(`/courses_details/${item?.id}`)}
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
                  <h1>{item.batchName}</h1>
                  <p>{item.studentCount}</p>
                  <p>
                    {item.language == "enhi"
                      ? "English & Hindi"
                      : item?.language == "en"
                      ? "English"
                      : "Hindi"}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <NotFound />
          )}
        </div>
        {/* </NavLink > */}
        {/* <button className="explore_course_btn">Explore Courses</button> */}
      </div>
    </>
  );
};

export default TopCourses;
