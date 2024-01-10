import React, { useContext, useEffect } from "react";
import "./JobPage.css";
import jobbanner from "../../../assets/jobbanner.png";
import Wrapper from "../../../components/Wrapper/Wrapper";
import { FaSortDown } from "react-icons/fa";
import { CoursesData } from "../../../context/courses/Courses";
import Latest_Articles from "../latest_articles/Latest_Articles";
import latestblog from "../../../assets/latestblog.png";
import ReactPlayer from "react-player";
import Course_Exam_Box from "../../../components/Course_Exam_Box/Course_Exam_Box";
import BookCounseling from "../../../components/Book_Counseling/BookCounseling";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { useNavigate, useParams } from "react-router-dom";
import ExamsBox from "../../../components/Exams_Box/ExamsBox";

const JobPage = () => {
  const latest_blogs = [
    {
      img: latestblog,
      title:
        "General EnglishPractice Sets Exam Warrior Series (English Medium)",
    },
    {
      img: latestblog,
      title:
        "General EnglishPractice Sets Exam Warrior Series (English Medium)",
    },
    {
      img: latestblog,
      title:
        "General EnglishPractice Sets Exam Warrior Series (English Medium)",
    },
    {
      img: latestblog,
      title:
        "General EnglishPractice Sets Exam Warrior Series (English Medium)",
    },
    {
      img: latestblog,
      title:
        "General EnglishPractice Sets Exam Warrior Series (English Medium)",
    },
  ];

  const { latestBlogs, getLatestBlogs, getCourses, courses, particularCategoryBlogs, getBlogsByCategory } =
    useContext(CoursesData);
  const navigate = useNavigate()
  const { categorySlug } = useParams()
  useEffect(() => {
    getBlogsByCategory(categorySlug)
    getLatestBlogs();
    getCourses(categorySlug, 2);
  }, []);
  return (
    <>
      <div className="jobpage_wrapper">
        <img src={jobbanner} alt="" />
        <Wrapper>
          <div className="jobpage_header">
            <p>
              <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span>  {">"}<span style={{ cursor: 'pointer' }} className="primary_color" onClick={() => navigate('/exams')}>Exams</span>  {">"}{" "}
              <span className="primary_color">{particularCategoryBlogs?.blogs ? particularCategoryBlogs?.blogs[0]?.category?.title : ''} </span>
            </p>

            <p className="job_header_blogs">
              {/* Blogs Category <FaSortDown /> */}
            </p>
          </div>
        </Wrapper>
        <p style={{ border: "1px solid #efefef" }}></p>
        <Wrapper>
          <div className="jobpage_lower_container">
            <div className="jobpage_left">
              {/* <Latest_Articles blog={particularCategoryBlogs} /> */}
              <ExamsBox title={particularCategoryBlogs?.blogs ? particularCategoryBlogs?.blogs[0]?.title : []}
                blog={particularCategoryBlogs?.blogs}
                from='view-more'
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {/* <Stack spacing={2}>
                  <Pagination count={10} color="secondary" />
                </Stack> */}
              </div>
            </div>
            <div className="jobpage_right">
              <div className="latest_blogs_container">
                <h3>Latest Blogs</h3>
                {latestBlogs?.blogs?.map((item, index) => (
                  <div className="latest_blogs" key={index} onClick={() => navigate(`/exams/${item?.category?.slug}/${item?.slug}`, {
                    state: {
                      id: item?.id
                    }
                  })}>
                    <img src={item.img} alt="" />
                    <p>{item.title}</p>
                  </div>
                ))}
              </div>

              {/* <div className="blog_youtube">
                <p>Youtube ─────────</p>
                <ReactPlayer width={"100%"} height={300} url="video.mp4" />
              </div> */}

              <div className="job_courses">
                <p>Courses ─────────</p>
                <div style={{ marginLeft: "1.5rem", marginTop: "1rem" }}>
                  {" "}
                  <Course_Exam_Box courses={courses} />{" "}
                </div>
              </div>

              <div className="job_counselling">
                <BookCounseling />
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default JobPage;
