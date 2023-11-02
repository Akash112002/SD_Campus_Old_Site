import React from "react";
import "./SimilarCourses.css";
import poster from "../../../assets/poster1.png";
import { LuRadio } from "react-icons/lu";

const SimilarCourses = () => {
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
  ];

  return (
    <>
      <div className="similar_courses_wrapper">
        <h1>
          Similar <span className="primary_color">Courses</span>
        </h1>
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
        <button className="explore_courses">Explore Courses</button>
      </div>
    </>
  );
};

export default SimilarCourses;
