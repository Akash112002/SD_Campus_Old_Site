import React, { useContext, useEffect } from "react";
import "./MyCourses.css";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import Wrapper from "../../../components/Wrapper/Wrapper";
import coursePic from "../../../assets/exams.png";
import { IoCalendarOutline } from "react-icons/io5";
import Course_Exam_Box from "../../../components/Course_Exam_Box/Course_Exam_Box";
import { CoursesData } from "../../../context/courses/Courses";
import VideoBox from "../../../components/YT_Video_Box/VideoBox";
import poster1 from "../../../assets/category/poster1.png";
import { NavLink } from "react-router-dom";

const MyCourses = () => {
  const { getCourses, courses } = useContext(CoursesData);

  useEffect(() => {
    getCourses();
  }, []);

  const my_courses = [
    {
      title: "SSC Foundation Mastery Live Course",
      img: coursePic,
      startDate: "20 Sep 2023",
      endDate: "26 Nov 2023",
    },
    {
      title: "SSC Foundation Mastery Live Course",
      img: coursePic,
      startDate: "20 Sep 2023",
      endDate: "26 Nov 2023",
    },
    {
      title: "SSC Foundation Mastery Live Course",
      img: coursePic,
      startDate: "20 Sep 2023",
      endDate: "26 Nov 2023",
    },
    {
      title: "SSC Foundation Mastery Live Course",
      img: coursePic,
      startDate: "20 Sep 2023",
      endDate: "26 Nov 2023",
    },
    {
      title: "SSC Foundation Mastery Live Course",
      img: coursePic,
      startDate: "20 Sep 2023",
      endDate: "26 Nov 2023",
    },
    {
      title: "SSC Foundation Mastery Live Course",
      img: coursePic,
      startDate: "20 Sep 2023",
      endDate: "26 Nov 2023",
    },
    {
      title: "SSC Foundation Mastery Live Course",
      img: coursePic,
      startDate: "20 Sep 2023",
      endDate: "26 Nov 2023",
    },
    {
      title: "SSC Foundation Mastery Live Course",
      img: coursePic,
      startDate: "20 Sep 2023",
      endDate: "26 Nov 2023",
    },
  ];

  return (
    <>
      <Navbar />
      <div className="mycourses_wrapper">
        <img src={poster1} alt="poster1" />
        <Wrapper>
          <p style={{ fontWeight: "500", marginTop: "1.5rem" }}>
            Home {">"} <span className="primary_color">My Courses</span>
          </p>
          <div className="mycourses">
            <h1>My Courses</h1>
            <div className="mycourse_container">
              {my_courses.map((item, index) => (
                <div className="mycourses_box">
                  <img src={item.img} alt="cover" />

                  <div className="mycourse_description">
                    <h2>{item.title}</h2>
                    <p>
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                          marginTop: "10px",
                        }}
                      >
                        <IoCalendarOutline />

                        <span>
                          Start on{" "}
                          <span style={{ fontWeight: "600", color: "#000" }}>
                            {item.startDate}
                          </span>{" "}
                          | End on{" "}
                          <span style={{ fontWeight: "600", color: "#000" }}>
                            {item.endDate}
                          </span>
                        </span>
                      </span>{" "}
                    </p>
                  </div>
                  <NavLink to="/course-detail-page">
                    <button>Let's Study</button>
                  </NavLink>
                </div>
              ))}
            </div>
          </div>
          <div className="recommended_courses">
            <div className="category_upper" style={{ marginBottom: "1rem" }}>
              {" "}
              <h2>Recommended courses for You</h2>
              <div>
                <p>View All</p>
              </div>
            </div>

            <Course_Exam_Box courses={courses} />
          </div>

          <div className="youtube_free_courses">
            <VideoBox yt_title="Free Learning" view="View All" />
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default MyCourses;
