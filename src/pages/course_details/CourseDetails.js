import React from "react";
import "./CourseDetails.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import FreeLive from "../courses/free_live_classes/FreeLive";
import Faq from "../courses/asked_Ques/Faq";
import Testimonial from "../home/testimonial/Testimonial";
import { LuRadio } from "react-icons/lu";
import { AiOutlineDownload } from "react-icons/ai";
import coursedetailbanner from "../../assets/coursedetails.png";
import DiscountBanner from "./discount_banner/DiscountBanner";
import CoursesDescription from "./courses_description/CoursesDescription";

const CourseDetails = () => {
  return (
    <>
      <div className="courses_details">
        <div className="course_details_wrapper">
          <Wrapper>
            <div className="course_details_header">
              <div className="course_details_leftside">
                <p>
                  <span>
                    <LuRadio /> LIVE CLASS
                  </span>
                  <span>English | Hindi</span>
                </p>
                <h1>SSC Foundation Mastery - Live Course</h1>
                <p>
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s, when an unknown
                  printer took a galley of type and scrambled it to make a type
                  specimen book <span>See more</span>
                </p>
                <p>
                  By: XYZ <span>+ 3 more teachers</span>
                </p>
                <div>
                  <p>Having any doubts about this course?</p>
                  <button>
                    <AiOutlineDownload />
                    Download Course Curriculum
                  </button>
                </div>
              </div>
              <div className="course_details_rightside">
                <img src={coursedetailbanner} alt="detailbanner" />
              </div>
            </div>
          </Wrapper>
        </div>

        <div className="discount_banner">
          <Wrapper>
            <DiscountBanner />
          </Wrapper>
        </div>

        <div className="free_live_classess">
          <Wrapper>
            <FreeLive />
          </Wrapper>
        </div>
        <div className="course_description">
          <Wrapper>
            <CoursesDescription />
          </Wrapper>
        </div>
        <div className="book_counselling">
          <Wrapper></Wrapper>
        </div>

        <div className="similar_courses">
          <Wrapper></Wrapper>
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

        <div className="india_top_educator_courses">
          <Wrapper></Wrapper>
        </div>
      </div>
    </>
  );
};

export default CourseDetails;
