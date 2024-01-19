import React, { useContext, useEffect } from "react";
import "./ExamsDetails.css";
// import NavBar from "../exams/navbar/NavBar";
import Footer from "../../components/Footer/Footer";
import Wrapper from "../../components/Wrapper/Wrapper";
import examDetailImg from "../../assets/exmas/article1.png";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { CoursesData } from "../../context/courses/Courses";
import { CircularProgress } from "@mui/material";
import LatestArticles from "../../components/Latest_Articles/LatestArticles";
import DOMPurify from "dompurify";
import { Helmet } from "react-helmet-async";
import Navbar from "../../components/Navbar/Navbar";
import MetaTags from "../../components/MetaData/MetaTag";
const ExamsDetails = () => {
  const location = useLocation();

  const { getBlogById, blogById, getLatestBlogs, latestBlogs, loading } =
    useContext(CoursesData);
  // console.log(location)
  const { slug } = useParams();
  useEffect(() => {
    getBlogById(slug);
    getLatestBlogs();
  }, [slug]);
  const navigate = useNavigate();
  // console.log(blogById);
  let sanitizedHTML = DOMPurify.sanitize(blogById?.desc);
  sanitizedHTML = sanitizedHTML.replace(/<h3>\s*&nbsp;\s*<\/h3>/gi, "");
  sanitizedHTML = sanitizedHTML.replace(/<h4>\s*&nbsp;\s*<\/h4>/gi, "");
  sanitizedHTML = sanitizedHTML.replace(/<p>\s*&nbsp;\s*<\/p>/gi, "");
  sanitizedHTML = sanitizedHTML.replace(/<h2>\s*<br>\s*<\/h2>/gi, "");
  sanitizedHTML = sanitizedHTML.replace(/<p>\s*<br>\s*<\/p>/gi, "");

  return (
    <>
      <Navbar />
      {/* <Helmet>

      </Helmet> */}
      <MetaTags

        title={blogById?.title}
        description={blogById?.excerptTitle}
        canonical={window.location.href}
        ogTitle={blogById?.title}
        ogDescription={blogById?.excerptTitle}
        ogImage={blogById?.featuredImage}
        ogUrl={window.location.href}
        twitterTitle={blogById?.title}
        twitterDescription={blogById?.excerptTitle}
        twitterImage={blogById?.featuredImage}
      />
      {/* <Helmet>
        <title></title>
        <meta name="description" content= />
        <link rel="canonical" href= />
        <meta property="og:title" content />
        <meta property="og:description" content= />
        <meta property="og:image" content= />
        <meta property="og:url" content= />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content= />
        <meta name="twitter:description" content= />
        <meta name="twitter:image" content= />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet> */}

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
        <div className="exam_details_wrapper">
          <Wrapper>
            <p style={{ fontWeight: "500", cursor: "pointer" }}>
              <span
                onClick={() => {
                  navigate("/");
                }}
              >
                Home {">"}{" "}
              </span>
              <span
                className="primary_color"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  navigate("/exams");
                }}
              >
                Exams{">"}{" "}
              </span>
              <span className="primary_color" style={{ cursor: "pointer" }}>
                {blogById?.title}
              </span>
            </p>
            <div className="exam_details_container">
              <div className="exam_details_header">
                <div className="exam_details_left">
                  <h1>{blogById?.title}</h1>
                  <img src={blogById?.featuredImage} alt="examdetailimg" />
                  <div className="exam-details-content">
                    <div style={{ color: "gray" }}>
                      {" "}
                      {blogById?.excerptTitle}
                    </div>
                    <div
                      dangerouslySetInnerHTML={{ __html: sanitizedHTML }}
                      className="html-text"
                    ></div>
                  </div>
                </div>
                <div className="exam_details_right">
                  <LatestArticles blogs={latestBlogs} />
                </div>
              </div>
            </div>
          </Wrapper>
        </div>
      )}

      <Footer />
    </>
  );
};

export default ExamsDetails;
