import React, { useContext, useEffect } from "react";
import "./CategoryPage.css";
import Navbar from "../../components/Navbar/Navbar";
import Wrapper from "../../components/Wrapper/Wrapper";
import Footer from "../../components/Footer/Footer";
import NotFound from "../../components/NotFound/NotFound";
import { CoursesData } from "../../context/courses/Courses";
import Testimonial from "../home/testimonial/Testimonial";
import Faq from "../courses/asked_Ques/Faq";
import ExamPrepration from "../courses/start_exam_prepration/ExamPrepration";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { LuRadio } from "react-icons/lu";
import { CircularProgress, Stack } from "@mui/material";
import poster1 from "../../assets/category/poster1.png";
import Course_Exam_Box from "../../components/Course_Exam_Box/Course_Exam_Box";
import ytposter from "../../assets/YT/poster.png";
import playbtn from "../../assets/YT/playbtn.png";

const CategoryPage = ({ title }) => {
  const top_educators_videos = [
    {
      img: ytposter,
      title:
        "2 लाख से अधिक पद सबसे बड़ी भर्ती | Railway New Vacancy 2023 | Railway Bharti Latest Update 2023",
      owner: "Sanjay Sir",
    },
    {
      img: ytposter,
      title:
        "2 लाख से अधिक पद सबसे बड़ी भर्ती | Railway New Vacancy 2023 | Railway Bharti Latest Update 2023",
      owner: "Sanjay Sir",
    },
    {
      img: ytposter,
      title:
        "2 लाख से अधिक पद सबसे बड़ी भर्ती | Railway New Vacancy 2023 | Railway Bharti Latest Update 2023",
      owner: "Sanjay Sir",
    },
    {
      img: ytposter,
      title:
        "2 लाख से अधिक पद सबसे बड़ी भर्ती | Railway New Vacancy 2023 | Railway Bharti Latest Update 2023",
      owner: "Sanjay Sir",
    },
  ];

  const { getAllTestSeries, testSeries, getCourses, courses, loading } =
    useContext(CoursesData);
  const location = useLocation();
  //console.log(location)
  const navigate = useNavigate();
  useEffect(() => {
    // console.log('hir')
    getCourses(location?.state?.name);
    getAllTestSeries(location?.state?.name);
  }, [location?.state?.name]);

  console.log(courses)
  return (
    <>
      <Navbar />
      {loading ? (
        <div
          style={{
            minHeight: "90vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {" "}
          <CircularProgress />
        </div>
      ) : (
        <div className="railway_wrapper">
          <div className="category_banner">
            {" "}
            <img src={poster1} alt="banner" />
          </div>

          <Wrapper>
            <div className="category_upper_part">
              <p>
                Home {">"} <span className="primary_color">{location?.state?.name}</span>
              </p>

              <div className="search_sort">
                <select id="sort">
                  <option value="">All</option>
                  <option value="freecourses">Free Courses</option>
                  <option value="paidcourses">Paid Courses</option>
                </select>
              </div>
            </div>

            <div className="new_courses_for_you" data-aos="fade-right">
              <div className="category_upper">
                {" "}
                <h2>
                  New Courses <span className="primary_color">For You</span>
                </h2>
                <NavLink to="./view-all">
                  <p>View All</p>
                </NavLink>
              </div>

              {/* <div className="courses_and_materials">
                {courses?.data?.length > 0 ? (
                  courses?.data?.map((item, index) => (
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
                            item?.batchSlug !== ""
                              ? item?.batchSlug
                              : "batch-name"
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
                          {item.batchName?.slice(0, 20)}
                          {item.batchName?.length > 20 ? "..." : ""}
                        </h1>
                        <p>{item.studentCount} Live Classes</p>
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
                  <NotFound title={"New Courses"} />
                )}
              </div> */}

              <div className="new_courses_container">
                <Course_Exam_Box courses={courses} />
              </div>

              <div className="mock_test_cointainer" data-aos="fade-right">
                <div className="category_upper">
                  {" "}
                  <h2>
                    Best Mock Test{" "}
                    <span className="primary_color">For You</span>
                  </h2>
                  <NavLink to="./view-all">
                    <p>View All</p>
                  </NavLink>
                </div>
                <div className="mock_test_box_container">
                  {" "}
                  <Course_Exam_Box courses={testSeries} />
                </div>
              </div>

              {/* <div className="best_mock_test">
              
                <div className="popular_exams_wrapper">
                  <h1>
                    Best Mock Test{" "}
                    <span className="primary_color">For You</span>
                  </h1>
                  <div className="popular_exam_box">
                    {testSeries?.data.length > 0 ? (
                      testSeries?.data?.map((item, index) => (
                        <div className="exam_box" key={index}>
                          <img src={item.banner} alt="poster" />
                          <h1>{item.name}</h1>
                          <div className="test_count">
                            <span style={{ fontWeight: "500" }}>
                              {item.noOfTest}
                            </span>{" "}
                            |{" "}
                            <span className="primary_color">1 Free Tests</span>
                          </div>

                          <div className="tests">
                            <p>40 Chapter Test</p>
                            <p>40 Sectional Test</p>
                            <p>45 Full Test</p>
                            <p className="more_test">+24 more tests</p>
                          </div>
                          <p className="language">
                            {item.language == "enhi"
                              ? "English & Hindi"
                              : item?.language == "en"
                              ? "English"
                              : "Hindi"}
                          </p>
                        </div>
                      ))
                    ) : (
                      <Stack
                        direction="row"
                        justifyContent="center"
                        sx={{ width: "100%" }}
                      >
                        <NotFound title={"Mock Test"} />
                      </Stack>
                    )}
                  </div>
                  {title !== "Test Series" && (
                    <button className="explore_exam">Explore {title}</button>
                  )}
                </div>
              </div> */}

              <div className="top_educators_yt" data-aos="fade-right">
                <div className="top_educators_yt_upper">
                  <h1>
                    India's top <span className="primary_color">educators</span>{" "}
                    to learn from
                  </h1>
                  <NavLink to="./view-all">
                    <p>View All</p>
                  </NavLink>
                </div>

                <div className="top_educators_yt_container">
                  {top_educators_videos.map((item, index) => (
                    <div className="yt_box" key={index}>
                      <img src={item.img} alt="ytPoster" />
                      <div className="yt_description">
                        <h1>{item.title}</h1>
                        <p>
                          By:{" "}
                          <span className="primary_color">{item.owner}</span>
                        </p>
                      </div>
                      <img
                        src={playbtn}
                        alt="playbtn"
                        className="yt_play_btn"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Testimonial />
              </div>
              <div>
                <Faq />
              </div>
            </div>
          </Wrapper>
          <div style={{ marginTop: "2rem" }}>
            <ExamPrepration />
          </div>
        </div>
      )}
      <Footer />
    </>
  );
};

export default CategoryPage;
