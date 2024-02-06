import React, { useContext, useEffect, useState } from "react";
import "./CategoryPage.css";
import Navbar from "../../components/Navbar/Navbar";
import Wrapper from "../../components/Wrapper/Wrapper";
import Footer from "../../components/Footer/Footer";
import NotFound from "../../components/NotFound/NotFound";
import { CoursesData } from "../../context/courses/Courses";
import Testimonial from "../home/testimonial/Testimonial";
import Faq from "../courses/asked_Ques/Faq";
import ExamPrepration from "../courses/start_exam_prepration/ExamPrepration";
import { NavLink, useLocation, useNavigate, useParams } from "react-router-dom";
import { LuRadio } from "react-icons/lu";
import { CircularProgress, MenuItem, Select, Stack, Typography } from "@mui/material";
import poster1 from "../../assets/category/poster1.png";
import Course_Exam_Box from "../../components/Course_Exam_Box/Course_Exam_Box";
import ytposter from "../../assets/YT/poster.png";
import playbtn from "../../assets/YT/playbtn.png";
import "../home/banner/Banner.css";
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import { FaAngleRight } from "react-icons/fa6";
import { FaAngleLeft } from "react-icons/fa6";
import { Link } from "react-router-dom";
import BookCounselling from "../course_details/book_counselling/BookCounselling";
import { Menu } from "@mui/icons-material";
import { HeadProvider, Title, Meta } from 'react-head';
import { ToastBar, Toaster } from "react-hot-toast";
import ReactPlayer from "react-player";

const CustomPrevArrow = (props) => {
  return (
    <div className="custom-prev-arrow" onClick={props.onClick}>
      {/* Your custom left arrow icon or content */}
      <span className="left_arrow">
        <FaAngleLeft />
      </span>
    </div>
  );
};

const CustomNextArrow = (props) => {
  return (
    <div className="custom-next-arrow" onClick={props.onClick}>
      {/* Your custom right arrow icon or content */}
      <span className="right_arrow">
        <FaAngleRight />
      </span>
    </div>
  );
};

const CategoryPage = ({ title }) => {
  const { slug } = useParams();
  const {
    getAllTestSeries,
    testSeries,
    getCourses,
    courses,
    loading,
    getBanner,
    getallYoutube,
    banner,
    youtube,
    getFreeCourses,
    getPaidCourses,
    paidCoursesData,
    freeCoursesData
  } = useContext(CoursesData);
  const location = useLocation();
  // console.log(courses?.data?.length)
  const navigate = useNavigate();
  useEffect(() => {
    // console.log('hir')
    // getCourses(location?.state?.name);
    if (slug) { getCourses(slug, 8, 'CategoryPage'); }


    // getAllTestSeries(slug);
    getBanner(location?.state?.id);
    getallYoutube(location?.state?.id);
  }, [slug]);
  const limit = 8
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
  // console.log("YT", youtube)

  // console.log("Cate", courses?.data[0])

  const settings = {
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    // arrows: true,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
  };

  const [filter, setFilter] = useState("all");

  return (
    <>

      <HeadProvider>
        <Link rel="icon" href="https://www.sdcampus.com/favicon.ico" />
        <Meta name="viewport" content="width=device-width,initial-scale=1" />
        <Link rel="apple-touch-icon" href="https://www.sdcampus.com/logo.png" />
        <Link rel="manifest" href="https://www.sdcampus.com/site.webmanifest" />
        <Title>{courses?.data ? courses?.data[0]?.category.metaTitle : 'title'}</Title>
        <Meta name="description" content={courses?.data[0]?.category.metaDesc} />
        <Meta name="keywords" content={courses?.data[0]?.category.metaDesc} />
        <Meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <Link rel="canonical" href={`/${courses?.data[0]?.category.slug}`} />
        <link rel="canonical" href={window.location.href} />
        <Meta property="og:locale" content="en_US" />
        <Meta property="og:site_name" content="SD Campus -" />
        <Meta property="og:type" content="website" />
        <Meta property="og:title" content={courses?.data[0]?.category.title} />
        <Meta property="og:description" content={courses?.data[0]?.category.metaDesc} />
        <Meta property="og:image" content={courses?.data[0]?.banner} />
        <Meta property="og:image:width" content="560" />
        <Meta property="og:image:height" content="292" />
        <Meta property="og:url" content={window.location.href} />
        <Meta name="twitter:card" content="summary_large_image" />
        <Meta name="twitter:title" content={courses?.data[0]?.category.metaTitle} />
        <Meta name="twitter:description" content={courses?.data[0]?.category.metaDesc} />
        <Meta name=" twitter:image" content={courses?.data[0]?.banner} />
      </HeadProvider>

      <Navbar />
      <Toaster />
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
          <div className="category_banner">
            {" "}
            {/* <img src={poster1} alt="banner" /> */}
            <div>
              <Slider {...settings}>
                {banner?.data?.map((item, index) => {

                  return (
                    <div className="banner" key={index}>
                      {item && (
                        <a
                          href={
                            item.link === "batch"
                              ? `${item.categoryDetails?.slug}/${item.batchDetails?.slug}`
                              : item.link === "category"
                                ? `${item.categoryDetails?.slug}`
                                : item.link === "link"
                                  ? `${item.linkWith}`
                                  : "#"
                          }
                          target={item.link === "link" ? "_blank" : "_self"}
                        >
                          <img src={item.url} alt={item.title} />
                        </a>
                      )}
                    </div>
                  );
                })}
              </Slider>
            </div>
          </div>

          <Wrapper>
            <div className="category_upper_part">
              <p>
                <span sx={{ cursor: "pointer" }} onClick={() => navigate("/")}>
                  Home
                </span>{" "}
                {">"}{" "}
                <span
                  className="primary_color"
                  style={{ textTransform: "capitalize" }}
                >
                  {courses?.data?.length !== 0
                    ? courses?.data[0]?.category?.title
                    : slug}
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
              <div className="category_upper">
                {" "}
                <h2>
                  New Courses <span className="primary_color">For You</span>
                </h2>
                {courses?.data?.length > 0 && (
                  <div
                    to="./view-all"
                    onClick={() => {
                      navigate("./view-all", {
                        state: {
                          data: courses,
                          slug: slug,
                          name: location?.state?.name,
                          from: "course",
                        },
                      });
                    }}
                  >
                    <p>View All</p>
                  </div>
                )}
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
                <Course_Exam_Box courses={filter == 'all' ? courses?.data : filter == 'free' ? freeCoursesData : paidCoursesData} slug={slug} from="course" />
              </div>

              {/* <div className="mock_test_cointainer" data-aos="fade-right">
                <div className="category_upper">
                  {" "}
                  <h2>
                    Best Mock Test{" "}
                    <span className="primary_color">For You</span>
                  </h2>
                  {testSeries?.data?.length > 0 && <div
                    onClick={() => {
                      navigate("./view-all", {
                        state: {
                          data: testSeries,
                          slug: slug,
                          name: location?.state?.name,
                          from: "test",
                        },
                      });
                    }}
                  >
                    <p>View All</p>
                  </div>}
                </div>
                <div className="mock_test_box_container">
                  {" "}
                  <Course_Exam_Box
                    courses={testSeries}
                    slug={slug}
                    from="test"
                    filter={filter}
                    title="Mock Test"
                  />
                </div>
              </div> */}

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

              <div>
                <Testimonial />
              </div>

              <div className="top_educators_yt" data-aos="fade-right">
                <div className="top_educators_yt_upper">
                  <h1>
                    India's top <span className="primary_color">educators</span>{" "}
                    to learn from
                  </h1>
                  {/* <NavLink to="./view-all">
                    <p>View All</p>
                  </NavLink> */}
                </div>

                <div className="top_educators_yt_container">
                  {youtube?.data?.map((item, index) => (
                    <div className="yt_box" key={index}>
                      {/* <img src={item.img} alt="ytPoster" /> */}
                      <div className="frame_cont_category_page">
                        {/* <iframe
                          id="frame"
                          src={item?.video_url}
                          // src="https://www.youtube.com/embed/88p3XuyAFMs?si=YCQ8quufBbn8u0EW"
                          title="YouTube video player"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        ></iframe> */}
                        <ReactPlayer
                          // url='https://www.youtube.com/embed/88p3XuyAFMs?si=YCQ8quufBbn8u0EW'
                          url={item?.video_url}
                          light={true}
                          playing
                          width='100%'
                          height='200px'
                        // playIcon={<img src={playbtn} alt="playbtn" className="yt_play_btn" />}
                        />

                      </div>
                      <div className="yt_description">
                        <h1>
                          {item.title?.slice(0, 55)}
                          {item.title?.length > 55 ? "..." : ""}
                        </h1>

                        {/* <p>
                          By:{" "}
                          <span className="primary_color">
                            {item.owner ? item?.owner : "Owner"}
                          </span>
                        </p> */}
                      </div>
                      {/* <img
                        src={playbtn}
                        alt="playbtn"
                        className="yt_play_btn"
                      /> */}
                    </div>
                  ))}
                </div>
              </div>

              <div className="book_counselling_category">
                <Wrapper>
                  <BookCounselling />
                </Wrapper>
              </div>

              <div style={{ marginBottom: "2rem", paddingTop: "10px" }}>
                <Faq />
              </div>
            </div>
          </Wrapper >
        </div >
      )}
      <Footer />
    </>
  );
};

export default CategoryPage;
