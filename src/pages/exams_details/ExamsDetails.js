import React, { useContext, useEffect } from "react";
import "./ExamsDetails.css";
import NavBar from "../exams/navbar/NavBar";
import Footer from "../../components/Footer/Footer";
import Wrapper from "../../components/Wrapper/Wrapper";
import examDetailImg from "../../assets/exmas/article1.png";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { CoursesData } from "../../context/courses/Courses";
import { CircularProgress } from "@mui/material";
import LatestArticles from "../../components/Latest_Articles/LatestArticles";
import DOMPurify from 'dompurify';

const ExamsDetails = () => {
  const location = useLocation();

  const {
    getBlogById,
    blogById,
    getLatestBlogs,
    latestBlogs,
    loading,
  } = useContext(CoursesData);
  // console.log(location)
  const { slug } = useParams()
  useEffect(() => {
    getBlogById(slug);
    getLatestBlogs()
  }, [slug]);
  const navigate = useNavigate();
  // console.log(blogById);
  let sanitizedHTML = DOMPurify.sanitize(blogById?.desc);
  sanitizedHTML = sanitizedHTML.replace(/<h3>\s*&nbsp;\s*<\/h3>/gi, '');
  sanitizedHTML = sanitizedHTML.replace(/<h4>\s*&nbsp;\s*<\/h4>/gi, '');
  sanitizedHTML = sanitizedHTML.replace(/<p>\s*&nbsp;\s*<\/p>/gi, '');
  sanitizedHTML = sanitizedHTML.replace(/<h2>\s*<br>\s*<\/h2>/gi, '');
  sanitizedHTML = sanitizedHTML.replace(/<p>\s*<br>\s*<\/p>/gi, '');

  return (
    <>
      <NavBar />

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
          <CircularProgress color="secondary"/>
        </div>
      ) : (
        <div className="exam_details_wrapper">
          <Wrapper>
            <p
              style={{ fontWeight: "500", cursor: "pointer" }}

            >
              <span onClick={() => {
                navigate("/");
              }}>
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
                {/* General English Practice Sets Exam Warrior Series (English Medium) */}
              </span>
            </p>
            <div className="exam_details_container">
              <div className="exam_details_header">
                <div className="exam_details_left">
                  <h1>
                    {/* General English Practice Sets Exam Warrior Series (English
                  Medium) */}
                    {blogById?.title}
                  </h1>
                  <img src={blogById?.featuredImage} alt="examdetailimg" />
                  <div className="exam-details-content">
                    <div
                      style={{ color: 'gray' }}
                    > {blogById?.excerptTitle}</div>
                    <div dangerouslySetInnerHTML={{ __html: sanitizedHTML }} className="html-text"></div>
                  </div>
                  {/* <p>
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s, when an unknown
                  printer took a galley of type and scrambled it to make a type
                  specimen book.
                </p> */}
                </div>
                <div className="exam_details_right">
                  <LatestArticles blogs={latestBlogs} />
                </div>
              </div>

              {/* <div className="table_content">
                <div className="table_content_left">
                  <div className="table_content_box">
                    <div className="table_content_upper">
                      <p>Table Of Content</p>
                      <TfiMenuAlt size={20} />
                    </div>
                    <div className="table_content_lower">
                      <Link to="section1" smooth={true} duration={500}>
                        {" "}
                        <p style={{ cursor: "pointer" }}>1 - Book Structure:</p>
                      </Link>

                      <Link to="section2" smooth={true} duration={500}>
                        <p style={{ cursor: "pointer" }}>2 - Book Features:</p>
                      </Link>
                      <Link to="section3" smooth={true} duration={500}>
                        <p style={{ cursor: "pointer" }}>3 - Why This Book:</p>
                      </Link>

                      <Link to="section4" smooth={true} duration={500}>
                        {" "}
                        <p style={{ cursor: "pointer" }}>4 - Conclusion</p>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="table_content_right">
                  <BookCounseling />
                </div>
              </div> */}

              {/* <div className="book_lower_details">
              <div className="book_structure">
                <h2>Book Structure:</h2>
                <p>
                  1. Well Researched Topics: Each topic is meticulously
                  researched and presented to ensure a thorough understanding.{" "}
                </p>
                <p>
                  2. Previous Years' Solved Papers: Gain valuable insights into
                  the exam format and question-solving strategies with our wide
                  collection of solved papers from prior years. Learn from the
                  past to excel in the future.
                </p>{" "}
                <p>
                  3. Topic-Specific Practice Sets: Improve your abilities and
                  monitor your progress with our carefully crafted
                  topic-specific practice sets. Identify your areas of weakness
                  and build your confidence with each set.
                </p>{" "}
                <p>
                  4. Strategies for Exam Success: Approach the exam with
                  assurance and priceless strategies offered by our
                  knowledgeable authors. Learn effective techniques to tackle
                  the exam with confidence.
                </p>
                <p>
                  5.Get ready for the real exam with our practice tests that
                  precisely replicate the format of the General English test.
                  Practice in exam-like situations to improve your preparation.
                </p>
              </div>

              <Element name="section2">
                <div className="book_features">
                  <h2>Book Features:</h2>
                  <p>
                    1. Extended Analysis and Accurate Solutions: Benefit from
                    our thorough study and analysis, which guarantees precise
                    and simple answers to all questions.
                  </p>
                  <p>
                    2. Developed by Subject Experts: To ensure high-quality
                    content, the study materials are curated by subject experts
                    who have in-depth knowledge of General English.{" "}
                  </p>
                  <p>
                    {" "}
                    3. Detailed Practice Exams: Our detailed practice exams
                    match the actual exam setting, providing a realistic and
                    productive study environment.
                  </p>
                  <p>
                    {" "}
                    4. Formulae Index: Find all the important formulae in one
                    handy appendix for quick and easy reference during exam
                    preparation.
                  </p>
                  <p>
                    5. Additional Resources: Strengthen your practice and study
                    with the extra resources offered in the book.{" "}
                  </p>
                  <p>
                    {" "}
                    6. Simple Terminology: We make use of clear and
                    easy-to-understand terminology that helps in your
                    comprehension of challenging concepts, ensuring you receive
                    high marks.
                  </p>
                  <p>
                    {" "}
                    7. Suitable for All Levels of Preparation: Whether you are a
                    beginner or a seasoned candidate, our book contains 10
                    practice sets that cover all levels of preparation.
                  </p>

                  <img src={featureImg} alt="bookfeature" />
                </div>
              </Element>

              <div className="exam_details_popular_exams">
                <PopularExams />
              </div>

              <Element name="section3">
                <div className="why_this_book">
                  <h2>Why This Book:</h2>
                  <p>
                    {" "}
                    1. Stay up to date with the General English exam pattern
                    with our latest edition, offering updated content for a
                    competitive edge.
                  </p>
                  <p>
                    {" "}
                    2. Enjoy a fantastic reading experience with our book,
                    printed to the highest standards by SD Publications.
                  </p>
                  <p>
                    3. Master problem-solving with tested techniques and concise
                    explanations, making complex ideas understandable.
                  </p>
                  <p>
                    {" "}
                    4. Simplified terminology for better comprehension and
                    retention of important information.
                  </p>
                  <p>
                    {" "}
                    5. Prepare with confidence, as our book is exclusively
                    tailored for General English Practice Sets Exam Warrior
                    Series (English Medium) aspirants, ensuring comprehensive
                    exam preparation for success.
                  </p>
                  <img src={featureImg} alt="bookfeature" />
                </div>
              </Element>

              <div className="conclusion">
                <h2>Conclusion</h2>
                <p>
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s, when an unknown
                  printer took a galley of type and scrambled it to make a type
                  specimen book. It has survived not only five centuries, but
                  also the leap into electronic typesetting, remaining
                  essentially unchanged. It was popularised in the 1960s with
                  the release of Letraset sheets containing.
                </p>
              </div>
            </div> */}

              {/* <div className="leave_a_comment">
              <div className="comment_box">
                <h2>Leave a Comment</h2>
                <p style={{ border: "1px solid gray" }}></p>
                <div className="comment_box_lower">
                  <input
                    type="text"
                    placeholder="Leave a comment..."
                    className="comment_box_input"
                  />
                  <div className="lower_input">
                    <input type="text" placeholder="Name*" />
                    <input type="text" placeholder="Email*" />
                  </div>
                  <div className="check_box">
                    <input type="checkbox" style={{ cursor: "pointer" }} />
                    <p>
                      Save my name, email, and website in this browser for the
                      next time I comment.
                    </p>
                  </div>
                  <button className="leave_comment_btn">Post Comment</button>
                </div>
              </div>
            </div> */}
            </div>
          </Wrapper>
        </div>
      )}

      <Footer />
    </>
  );
};

export default ExamsDetails;
