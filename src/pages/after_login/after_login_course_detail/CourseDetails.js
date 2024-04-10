import React, { useContext, useEffect, useState } from "react";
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
import { CoursesData } from "../../../context/courses/Courses";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import banner from "../../../assets/poster1.png";
import { IoCalendarOutline, IoTimer } from "react-icons/io5";
import { MdOutlineTrackChanges } from "react-icons/md";

const CourseDetails = () => {


  const { batchSlug } = useParams()
  const { getBatchDetailsById, course, getLecturesByBatchId, lectures } = useContext(CoursesData)


  useEffect(() => {
    //batch-details
    getBatchDetailsById(batchSlug);
    getLecturesByBatchId(batchSlug);
    // getLecturesByBatchId(batchSlug);
    // setStickyNav(false);
  }, []);


  const navigate = useNavigate()

  const [activeSection, setActiveSection] = useState('info')
  const handleClickScroll = () => {
    const element = document.getElementById("emi");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="after_login_course_details_wrapper">
        <div className="after_login_course_details_container">
          <div className="course_details_upperside">
            <div className="course_details_title">
              <h1>{course?.data?.batchName}</h1>
              <div className="cd_share_icon">
                <IoShareSocialOutline />
              </div>
            </div>
            <div className="course_details_tabs">
              <p style={{ borderBottom: activeSection == 'info' ? '5px solid #b042f5' : '', borderRadius: '5px', width: '50px', textAlign: 'center' }} onClick={() => {
                const element = document.getElementById("info-course-details");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                  setActiveSection('info')
                }
              }}>Info</p>
              <p style={{ borderBottom: activeSection == 'study' ? '5px solid #b042f5' : '', borderRadius: '5px', width: '50px', textAlign: 'center' }} onClick={() => {
                const element = document.getElementById("study-course-details");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                  setActiveSection('study')
                }
              }}>Study</p>
              <p style={{ borderBottom: activeSection == 'educators' ? '5px solid #b042f5' : '', borderRadius: '5px', width: '50px', textAlign: 'center' }} onClick={() => {
                const element = document.getElementById("educators-course-details");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                  setActiveSection('educators')
                }
              }}>Educators</p>
              <p style={{ borderBottom: activeSection == 'faq' ? '5px solid #b042f5' : '', borderRadius: '5px', width: '50px', textAlign: 'center' }} onClick={() => {
                const element = document.getElementById("faq-course-details");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                  setActiveSection('faq')
                }
              }}>FAQ</p>
            </div>
          </div>

          <div className="course_details_info" id='info-course-details'>
            <h2>Info</h2>
            <p className="info_description"><div
              dangerouslySetInnerHTML={{ __html: course?.data?.description }}
            />
            </p>
            <div className="course_details_data">
              <div className="batch_start">
                <IoMdCalendar className="course_info_icon" />
                <p>
                  <p>Batch Start on</p>
                  <p>{course?.data?.startingDate}</p>
                </p>
              </div>
              <div className="course_duration">
                <IoMdTime className="course_info_icon" />
                <p>
                  <p>Duration</p>
                  <p>{course?.data?.duration ? course?.data?.duration : 8} days</p>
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
              {course?.data?.teachers?.map((item, index) => {
                return (<div className="free_demo_videos_container" key={index}>
                  <div className="freedemo_left">
                    <img src={playIcon} onClick={() => { window.open(item?.demoVideo) }} style={{ cursor: 'pointer' }} alt="playicon" />
                    <p>{course?.data?.batchName}</p>
                    <p>By: {item?.name}</p>
                  </div>
                  <div className="freedemo_right">
                    <img style={{ height: '200px' }} src={item?.profilePhoto} alt="mam" />
                  </div>
                </div>)
              })}


            </div>
          </div>

          <div className="course_details_study" id='study-course-details'>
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

          <div className="course_details_faq" id='faq-course-details'>
            <Faq />
          </div>
        </div>

        <div className="course_details_right_course">
          <div className="quality_course_box">
            <img src={course?.data?.banner} alt="posterImg" height={150} width={400} />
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
                      {course?.data?.startingDate}{' '}
                    </span>

                    {/* <span style={{ fontWeight: "600", color: "#000" }}> */}
                    {/* {course?.data?.endingDate} */}
                    {/* </span> */}
                  </span>
                </span>
              </p>

              <p className="price_discount">
                {!course?.data?.paid && < p className="course_price">Free</p>}

                {course?.data?.paid && <p className="course_price">
                  ₹{course?.data?.discount}
                  <span>
                    <del>  ₹{course?.data?.amount}</del>
                  </span>
                </p>}

                <p className="course_discount"></p>
              </p>
            </div>
            <div className="courses_buy_button">
              <button className="buy_now" onClick={() => {
                navigate(`/learning/${course?.data?.categoryDetails?.slug}/${batchSlug}/checkout`)
              }}>Buy Now</button>
            </div>
          </div>
        </div>
      </div >
    </>
  );
};

export default CourseDetails;
