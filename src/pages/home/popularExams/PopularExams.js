import React, { useContext, useEffect } from "react";
import "./PopularExam.css";
import exams from "../../../assets/exams.png";
import { CoursesData } from "../../../context/courses/Courses";
import NotFound from "../../../components/NotFound/NotFound";

const PopularExams = ({ title }) => {
  const popular_exams = [
    {
      exam_name: "Delhi Police Constable2023 Mock Test",
      tests: "216 Total Tests",
      chapter_test: "107 Chapter Test",
      sectional_test: "40 Sectional Test",
      full_test: "45 Full Test",
      more_test: "+24 more tests",
      img: exams,
      language: "Hindi / English",
    },
    {
      exam_name: "Delhi Police Constable2023 Mock Test",
      tests: "216 Total Tests",
      chapter_test: "107 Chapter Test",
      sectional_test: "40 Sectional Test",
      full_test: "45 Full Test",
      more_test: "+24 more tests",
      img: exams,
      language: "Hindi / English",
    },
    {
      exam_name: "Delhi Police Constable2023 Mock Test",
      tests: "216 Total Tests",
      chapter_test: "107 Chapter Test",
      sectional_test: "40 Sectional Test",
      full_test: "45 Full Test",
      more_test: "+24 more tests",
      img: exams,
      language: "Hindi / English",
    },
    {
      exam_name: "Delhi Police Constable2023 Mock Test",
      tests: "216 Total Tests",
      chapter_test: "107 Chapter Test",
      sectional_test: "40 Sectional Test",
      full_test: "45 Full Test",
      more_test: "+24 more tests",
      img: exams,
      language: "Hindi / English",
    },
    {
      exam_name: "Delhi Police Constable2023 Mock Test",
      tests: "216 Total Tests",
      chapter_test: "107 Chapter Test",
      sectional_test: "40 Sectional Test",
      full_test: "45 Full Test",
      more_test: "+24 more tests",
      img: exams,
      language: "Hindi / English",
    },
  ];

  const { getAllTestSeries, testSeries } = useContext(CoursesData);
  useEffect(() => {
    getAllTestSeries();
  }, []);
  // console.log('line64', testSeries)
  return (
    <>
      <div className="popular_exams_wrapper" data-aos="fade-right">
        <h1>Popular {title ? title : "Exams"}</h1>
        <div className="popular_exam_box">
          {/* {popular_exams.map((item, index) => ( */}
          {testSeries?.data.length > 0 ? (
            testSeries?.data?.map((item, index) => (
              <div className="exam_box" key={index} onClick={() => window.open(`${item.link}`, '_blank')}>
                <img src={item.banner} alt="poster" />
                <h1>{item.name}</h1>
                <div className="test_count">
                  <span style={{ fontWeight: "500" }}></span>
                  <span className="primary_color">{item?.noOfTest} Tests | {item.stream ?? ""}</span>
                </div>
                <div className="tests">
                  <p>  {item.language == "enhi"
                    ? "English & Hindi"
                    : item?.language == "en"
                      ? "English"
                      : "Hindi"}</p>
                  {/* <p>40 Sectional Test</p>
                  <p>45 Full Test</p> */}
                  {/* <p className="more_test"></p> */}
                </div>
                <p className="language" onClick={() => window.open(`${item.link}`, '_blank')}>
                  Know more
                </p>
              </div>
            ))
          ) : (
            <NotFound />
          )}
        </div>
        {title !== "Test Series" && (
          <button className="explore_exam" onClick={() => window.open('https://exams.sdcampus.com/', '_blank')} >Explore {title}</button>
        )}
      </div>
    </>
  );
};

export default PopularExams;
