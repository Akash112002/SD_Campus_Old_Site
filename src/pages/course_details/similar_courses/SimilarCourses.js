import React, { useContext, useEffect } from "react";
import "./SimilarCourses.css";
import poster from "../../../assets/poster1.png";
import { LuRadio } from "react-icons/lu";
import { CoursesData } from "../../../context/courses/Courses";
import NotFound from "../../../components/NotFound/NotFound";

const SimilarCourses = ({ course }) => {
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
  const { getCourses, courses } = useContext(CoursesData)

  const handleCategoryChange = () => {
    getCourses(course?.stream)

  }

  useEffect(() => {
    handleCategoryChange()
  }, [])
  return (
    <>
      <div className="similar_courses_wrapper">
        <h1>
          Similar <span className="primary_color">Courses</span>
        </h1>
        <div className="courses_and_materials">
          {courses?.data?.length > 0 ? courses?.data?.map((item, index) => (
            <div className="card" key={index}>
              <span>
                <LuRadio /> LIVE CLASS
              </span>
              <div className="poster">
                <img src={item.banner} alt="poster" style={{ objectFit: 'cover', width: '200px', height: '120px', borderRadius: '8px' }} />
              </div>
              <div className="description">
                <h1>{item.batchName}</h1>
                <p>12</p>
                <p>{item.language == 'enhi' ? 'English & Hindi' : item?.language == 'en' ? 'English' : "Hindi"}</p>
              </div>
            </div>
          )) : <NotFound />}
        </div>
        <button className="explore_courses">Explore Courses</button>
      </div>
    </>
  );
};

export default SimilarCourses;
