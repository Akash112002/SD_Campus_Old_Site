import React, { useContext, useEffect, useState } from "react";
import "./ViewAll.css";
import Navbar from "../../components/Navbar/Navbar";
import Wrapper from "../../components/Wrapper/Wrapper";
import Footer from "../../components/Footer/Footer";
import Testimonial from "../home/testimonial/Testimonial";
import Faq from "../courses/asked_Ques/Faq";
import { CircularProgress, MenuItem, Select, Stack } from "@mui/material";
import poster1 from "../../assets/category/poster1.png";
import Course_Exam_Box from "../../components/Course_Exam_Box/Course_Exam_Box";
import { CoursesData } from "../../context/courses/Courses";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Banner from "../home/banner/Banner";

const ViewAll = () => {
  const { loading, getCourses, courses, testSeries, getAllTestSeries, getFreeCourses,
    getBanner,
    banner,
    getPaidCourses,
    paidCoursesData,
    freeCoursesData } =
    useContext(CoursesData);
  const location = useLocation();
  const navigate = useNavigate();

  const { slug } = useParams();
  useEffect(() => {
    getCourses(slug);
    getAllTestSeries(slug);
    setTimeout(() => {
      getBanner(courses?.data ? courses?.data[0]?.category?.id : '')
    }, 2000)
    // getBannner()
  }, []);
  const [filter, setFilter] = useState("all");
  const limit = 100
  const handleTypeChange = (type) => {
    if (type == 'free') {
      setFilter('free')

      getFreeCourses(slug, limit)
    }
    if (type == 'paid') {
      setFilter('paid')
      getPaidCourses(slug, limit)
    }
    if (type == 'all') {
      setFilter('all')
      getCourses(slug, limit)
    }
  }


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
          <CircularProgress color="secondary" />
        </div>
      ) : (
        <div className="railway_wrapper">
          {/* <div className="category_banner">
            {" "}
            <img src={poster1} alt="banner" />
          </div> */}
          <section className="hero_section">
            <Banner banner={banner?.data} />
          </section>
          <Wrapper>
            <div className="category_upper_part">
              <p>
                <span
                  onClick={() => {
                    navigate("/");
                  }}
                >
                  Home{" "}
                </span>
                {">"}{" "}
                <span
                  style={{ cursor: "pointer", textTransform: "capitalize" }}
                  onClick={() =>
                    navigate(`/${location?.state?.slug}`, {
                      state: {
                        name: location?.state?.name,
                      },
                    })
                  }
                >
                  {courses?.data?.length !== 0
                    ? courses?.data[0]?.category?.title
                    : slug}
                </span>
                {"  "}
                {">"}{" "}
                <span className="primary_color">
                  New{" "}
                  {location?.state?.from == "test" ? "Test Series" : "Courses"}{" "}
                  for You
                </span>
              </p>

              <div className="search_sort" >
                {/* <Typography>Filter</Typography> */}
                < Select
                  sx={{ height: '25px', width: '100px' }}

                  value={filter}
                >
                  <MenuItem value="all" onClick={() => handleTypeChange('all')}>All</MenuItem>
                  <MenuItem value="free" onClick={() => {
                    handleTypeChange('free')
                  }}>Free Courses</MenuItem>
                  <MenuItem value="paid" onClick={() => handleTypeChange('paid')}>Paid Courses</MenuItem>
                </Select>
              </div>
            </div>

            <div className="new_courses_for_you" data-aos="fade-right">
              {/* <div className="category_upper">
                {" "}
                <h2>
                  New {location?.state?.from == 'test' ? "Test Series" : 'Courses'}  <span className="primary_color">For You</span>
                </h2>
                <p>View All</p>
              </div> */}

              <div className="new_courses_container">
                {/* <Course_Exam_Box
                  courses={
                    location?.state?.from == "test" ? testSeries : courses?.data
                  }
                  slug={slug}
                /> */}
                <Course_Exam_Box courses={filter == 'all' ? courses?.data : filter == 'free' ? freeCoursesData : paidCoursesData} slug={slug} from="course" />

                {/* <Course_Exam_Box /> */}
                {/* <Course_Exam_Box /> */}
                {/* <Course_Exam_Box /> */}
              </div>

              <div>
                <Testimonial />
              </div>
              <div style={{ marginBottom: "2rem" }}>
                <Faq />
              </div>
            </div>
          </Wrapper>
        </div>
      )}
      <Footer />
    </>
  );
};

export default ViewAll;
