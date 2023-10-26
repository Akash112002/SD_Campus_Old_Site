import React from "react";
import "./TopCourses.css";
import poster from "../../../assets/poster1.png";
import { LuRadio } from "react-icons/lu";

const TopCourses = () => {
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
      title: "SSC GD",
    },
  ];

  const top_courses = [
    {
      course_name: "SSC Foundation Mastery",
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
    {
      course_name: "SSC Super Pack",
      counts: "150 Live classes",
      language: "Hinglish",
      img: poster,
      alt: "poster",
    },
  ];

  return (
    <>
      <div className="top_courses_wrapper">
        <p>
          Top <span className="primary_color">Courses</span> and Complete{" "}
          <span className="primary_color">Study Material</span> Included
        </p>
        <div className="courses_names">
          {top_courses_names.map((item, index) => (
            <p key={index}>{item.title}</p>
          ))}
        </div>
        <div className="courses_and_materials">
          {top_courses.map((item, index) => (
            <div className="card" key={index}>
              <span>
                <LuRadio /> LIVE CLASS
              </span>
              <div className="poster">
                <img src={item.img} alt="poster" />
              </div>
              <div className="description">
                <h1>{item.course_name}</h1>
                <p>{item.counts}</p>
                <p>{item.language}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="explore_course_btn">Explore Courses</button>
      </div>
    </>
  );
};

export default TopCourses;
