import React, { useContext, useEffect, useState } from "react";
import "./CourseDetails.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import FreeLive from "../courses/free_live_classes/FreeLive";
import Faq from "../courses/asked_Ques/Faq";
import Testimonial from "../home/testimonial/Testimonial";
import { LuRadio } from "react-icons/lu";
import { AiOutlineWhatsApp } from "react-icons/ai";
import DiscountBanner from "./discount_banner/DiscountBanner";
import CoursesDescription from "./courses_description/CoursesDescription";
import BookCounselling from "./book_counselling/BookCounselling";
import SimilarCourses from "./similar_courses/SimilarCourses";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { CoursesData } from "../../context/courses/Courses";
import { useLocation, useParams } from "react-router-dom";
import TopEducators from "../home/topEducators/TopEducators";

const CourseDetails = () => {
  const [fullContentVisible, setFullContentVisible] = useState(false);

  const toggleContentVisibility = () => {
    setFullContentVisible(!fullContentVisible);
  };

  const { getBatchDetailsById, course, getLecturesByBatchId, lectures } =
    useContext(CoursesData);
  const { Id } = useParams();
  const location = useLocation()
  useEffect(() => {
    getBatchDetailsById(location?.state?.id);
    getLecturesByBatchId(location?.state?.id);
  }, []);

  // console.log(location)

  const strippedString = course?.data?.description.replace(/(<([^>]+)>)/gi, "");
  return (
    <>
      <Navbar />
      <div className="course_details_wrapper">
        <Wrapper>
          <div className="course_details_header">
            <div className="course_details_leftside">
              <p className="live_icon">
                <span className="live_class_icon">
                  <LuRadio /> LIVE CLASS
                </span>
                <span className="detail_lang">English | Hindi</span>
              </p>
              <h1>{course?.data?.batchName}</h1>
              <p className="course_details_header_para">
                {fullContentVisible
                  ? `${strippedString?.slice(0, 800)}`
                  : `${strippedString?.slice(0, 300)}...`}
                {" "}
                <span
                  onClick={toggleContentVisibility}
                  style={{ color: "red", fontWeight: "600", cursor: "pointer" }}
                >
                  {fullContentVisible ? "See Less" : "See More"}
                </span>
              </p>
              <p className="teacher_name">
                By: {course?.data?.teachers[0]?.name}{" "}
                {course?.data?.teachers.length > 0 ? (
                  <span className="primary_color">
                    & {course?.data?.teachers.length - 1} more teachers
                  </span>
                ) : (
                  ""
                )}
              </p>
              <div className="download_course_btn">
                <p>Having any doubts about this course?</p>
                <button
                  onClick={() =>
                    window.open(`https://wa.me/7428394519`, "_blank")
                  }
                >
                  <AiOutlineWhatsApp style={{ fontSize: "18px" }} />
                  Contact to Support
                </button>
              </div>
            </div>
            <div className="course_details_rightside">
              <img
                src={course?.data?.banner}
                alt="detailbanner"
                style={{ objectFit: "cover", width: "100%" }}
              />
            </div>
          </div>
        </Wrapper>
      </div>
      <div className="discount_banner">
        <Wrapper>
          <DiscountBanner course={course?.data} payModal={location?.state?.payModal} />
        </Wrapper>
      </div>

      <div className="free_live_classess">
        <Wrapper>
          <TopEducators from="Course Details" list={course?.data?.teachers} />
        </Wrapper>
      </div>
      <div className="free_live_classess">
        <Wrapper>
          <FreeLive Id={location?.state?.id} />
        </Wrapper>
      </div>
      <div className="course_description">
        <Wrapper>
          <CoursesDescription course={course?.data} />
        </Wrapper>
      </div>
      {/* <div className="book_counselling">
        <Wrapper>
          <BookCounselling />
        </Wrapper>
      </div> */}

      <div className="similar_courses">
        <Wrapper>
          <SimilarCourses course={course?.data?.stream} />
        </Wrapper>
      </div>

      <div className="FAQ_Section">
        <Wrapper>
          <Faq />
        </Wrapper>
      </div>

      <div className="testimonials_section">
        <Wrapper>
          <Testimonial />
        </Wrapper>
      </div>

      {/* <div className="india_top_educator_courses">
        <Wrapper>
          <India_TopEducators />
        </Wrapper>
      </div> */}
      <Footer />
    </>
  );
};

export default CourseDetails;
