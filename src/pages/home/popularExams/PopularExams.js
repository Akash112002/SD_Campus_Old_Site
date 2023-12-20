import React, { useContext, useEffect } from "react";
import "./PopularExam.css";
import { CoursesData } from "../../../context/courses/Courses";
import NotFound from "../../../components/NotFound/NotFound";
import Course_Exam_Box from "../../../components/Course_Exam_Box/Course_Exam_Box";

const PopularExams = ({ title }) => {
  const { getAllTestSeries, testSeries } = useContext(CoursesData);
  useEffect(() => {
    getAllTestSeries();
  }, []);
  // console.log('line64', testSeries)
  return (
    <>
      <div className="popular_exams_wrapper" data-aos="fade-right">
        <div className="popular_upper_part">
          <h1>Popular {title ? title : "Exams"}</h1>
          <p>View All</p>
        </div>

        {/* <div className="popular_exam_box">
          {testSeries?.data.length > 0 ? (
            testSeries?.data?.map((item, index) => (
              <div
                className="exam_box"
                key={index}
                onClick={() => window.open(`${item.link}`, "_blank")}
              >
                <img src={item.banner} alt="poster" />
                <h1>{item.name}</h1>
                <div className="test_count">
                  <span style={{ fontWeight: "500" }}></span>
                  <span className="primary_color">
                    {item?.noOfTest} Tests | {item.stream ?? ""}
                  </span>
                </div>
                <div className="tests">
                  <p>
                    {" "}
                    {item.language == "enhi"
                      ? "English & Hindi"
                      : item?.language == "en"
                      ? "English"
                      : "Hindi"}
                  </p>
                </div>
                <p
                  className="language"
                  onClick={() => window.open(`${item.link}`, "_blank")}
                >
                  Know more
                </p>
              </div>
            ))
          ) : (
            <NotFound />
          )}
        </div> */}

        {/* New exams design  */}
        <Course_Exam_Box />

        {title !== "Test Series" && (
          <button
            className="explore_exam"
            onClick={() => window.open("https://exams.sdcampus.com/", "_blank")}
          >
            Explore {title}
          </button>
        )}
      </div>
    </>
  );
};

export default PopularExams;
