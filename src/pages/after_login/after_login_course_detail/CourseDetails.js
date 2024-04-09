import React from "react";
import "./CourseDetails.css";
import { IoShareSocialOutline } from "react-icons/io5";
import { IoMdCalendar } from "react-icons/io";
import { IoMdTime } from "react-icons/io";
import { MdOutlineSubscriptions } from "react-icons/md";
import { MdOutlineDownloadForOffline } from "react-icons/md";
import playIcon from "../../../assets/playicon.png";
import mamImg from "../../../assets/mam.png";
import { FaRegAddressCard } from "react-icons/fa";
import { MdOutlineRule } from "react-icons/md";
import { MdOutlineCampaign } from "react-icons/md";
import { MdOutlineNoteAlt } from "react-icons/md";
import { FaRegNoteSticky } from "react-icons/fa6";
import Wrapper from "../../../components/Wrapper/Wrapper";
import TopEducators from "../../home/topEducators/TopEducators";
import Faq from "../../courses/asked_Ques/Faq";
import banner from "../../../assets/poster1.png";
import { IoCalendarOutline, IoTimer } from "react-icons/io5";
import { MdOutlineTrackChanges } from "react-icons/md";

const CourseDetails = () => {
  return (
    <>
      <div className="after_login_course_details_wrapper">
        <div className="after_login_course_details_container">
          <div className="course_details_upperside">
            <div className="course_details_title">
              <h1>SHAKTI Batch for Sainik School</h1>
              <div className="cd_share_icon">
                <IoShareSocialOutline />
              </div>
            </div>
            <div className="course_details_tabs">
              <p>Info</p>
              <p>Study</p>
              <p>Educators</p>
              <p>FAQ</p>
            </div>
          </div>

          <div className="course_details_info">
            <h2>Info</h2>
            <p className="info_description">
              The best faculties in India will cover the full syllabus of each
              subject General Awareness Reasoning Ability The best faculties in
              India will cover the full syllabus of each subject General
              Awareness Reasoning Ability The best faculties in India will cover
              the full syllabus of each subject General Awareness Reasoning
              Ability The best faculties in India will cover the full syllabus
              of each subject General Awareness Reasoning Ability The best
              faculties in India will cover the full syllabus of each subject
              General Awareness Reasoning Ability The best faculties in India
              will cover the full syllabus of each subject General Awareness
              Reasoning Ability The best faculties in India will cover the full
              syllabus of each subject General Awareness Reasoning Ability The
              best faculties in India will cover the full syllabus of each
              subject General Awareness Reasoning Ability The best faculties in
              India will cover the full syllabus of each subject General
              Awareness Reasoning Ability See More
            </p>
            <div className="course_details_data">
              <div className="batch_start">
                <IoMdCalendar className="course_info_icon" />
                <p>
                  <p>Batch Start on</p>
                  <p>20 Sep 2023</p>
                </p>
              </div>
              <div className="course_duration">
                <IoMdTime className="course_info_icon" />
                <p>
                  <p>Duration</p>
                  <p>6 Months</p>
                </p>
              </div>
              <div className="recorded_classes">
                <MdOutlineSubscriptions className="course_info_icon" />
                <p>
                  <p>Recorded Classes</p>
                  <p>80</p>
                </p>
              </div>
              <div className="course_download">
                <MdOutlineDownloadForOffline className="course_info_icon" />
                <p>
                  <p>Download</p>
                  <p>Schedule</p>
                </p>
              </div>
            </div>
          </div>

          <div className="course_details_demo_videos">
            <h2>Free Demo Videos</h2>

            <div className="free_demo_videos">
              <div className="free_demo_videos_container">
                <div className="freedemo_left">
                  <img src={playIcon} alt="playicon" />
                  <p>SHAKTI Batch for Sainik School</p>
                  <p>By: Niharika Mam</p>
                </div>
                <div className="freedemo_right">
                  <img src={mamImg} alt="mam" />
                </div>
              </div>
              <div className="free_demo_videos_container">
                <div className="freedemo_left">
                  <img src={playIcon} alt="playicon" />
                  <p>SHAKTI Batch for Sainik School</p>
                  <p>By: Niharika Mam</p>
                </div>
                <div className="freedemo_right">
                  <img src={mamImg} alt="mam" />
                </div>
              </div>
              {/* <div className="free_demo_videos_container">
                <div className="freedemo_left">
                  <img src={playIcon} alt="playicon" />
                  <p>SHAKTI Batch for Sainik School</p>
                  <p>By: Niharika Mam</p>
                </div>
                <div className="freedemo_right">
                  <img src={mamImg} alt="mam" />
                </div>
              </div> */}
            </div>
          </div>

          <div className="course_details_study">
            <h2>Study</h2>

            <div className="study_container">
              <div className="study_box">
                <FaRegAddressCard className="study_box_icon" />
                <p>Classes</p>
              </div>
              <div className="study_box">
                <MdOutlineRule className="study_box_icon" />
                <p>Tests & Quiz</p>
              </div>
              <div className="study_box">
                <MdOutlineCampaign className="study_box_icon" />
                <p>Tests & Quiz</p>
              </div>
              <div className="study_box">
                <MdOutlineNoteAlt className="study_box_icon" />
                <p>Notes</p>
              </div>
              <div className="study_box">
                <FaRegNoteSticky className="study_box_icon" />
                <p>DPP’s</p>
              </div>
            </div>
          </div>

          {/* <div className="course_details_educators">
            <h2>Educators</h2>
            <section className="top_educators">
              <Wrapper>
                <TopEducators from="Home Page" />
              </Wrapper>
            </section>
          </div> */}

          <div className="course_details_faq">
            <Faq />
          </div>
        </div>

        <div className="course_details_right_course">
          <div className="quality_course_box">
            <img src={banner} alt="posterImg" height={150} width={400} />
            <div className="course_box_description">
              <h1>
                {/* {item.batchName?.slice(0, 25)}
                  {item.batchName?.length > 25 ? "..." : ""} */}
              </h1>
              <p style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <MdOutlineTrackChanges />
                <p>Targeted Batch for CDS</p>
              </p>
              <p>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                >
                  <IoCalendarOutline />
                  <span>
                    Start on{" "}
                    <span style={{ fontWeight: "600", color: "#000" }}>
                      START DATE
                    </span>
                    <span style={{ fontWeight: "600", color: "#000" }}>
                      END DATE
                    </span>
                  </span>
                </span>
              </p>

              <p className="price_discount">
                <p className="course_price">Free</p>

                <p className="course_price">
                  ₹REAL PRICE
                  <span>
                    <del>PRICE</del>
                  </span>
                </p>

                <p className="course_discount"></p>
              </p>
            </div>
            <div className="courses_buy_button">
              <button className="buy_now">Buy Now</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CourseDetails;
