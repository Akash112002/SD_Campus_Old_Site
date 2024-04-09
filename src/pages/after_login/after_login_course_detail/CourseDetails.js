import React, { useContext, useEffect } from "react";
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

  console.log("batch Details", course)
  console.log("batch Details lectures", lectures)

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
              <p>Info</p>
              <p>Study</p>
              <p>Educators</p>
              <p>FAQ</p>
            </div>
          </div>

          <div className="course_details_info">
            <h2>Info</h2>
            <div
              dangerouslySetInnerHTML={{ __html: course?.data?.description }}
            />
            <div className="course_details_data">
              <div className="batch_start">
                <IoMdCalendar />
                <p>
                  <p>Batch Start on</p>
                  <p>{course?.data?.startingDate}</p>
                </p>
              </div>
              <div className="course_duration">
                <IoMdTime />
                <p>
                  <p>Duration</p>
                  <p>{course?.data?.duration} months</p>
                </p>
              </div>
              <div className="recorded_classes">
                <MdOutlineSubscriptions />
                <p>
                  <p>Recorded Classes</p>
                  <p>80</p>
                </p>
              </div>
              <a src={course?.data?.planner?.fileLoc}><div className="course_download">
                <MdOutlineDownloadForOffline />
                <p>
                  <p>Download</p>
                  <p>Schedule</p>
                </p>
              </div>
              </a>
            </div>
          </div>

          <div className="course_details_demo_videos">
            <h2>Free Demo Videos</h2>

            <div className="free_demo_videos">
              {lectures?.data?.batchLectures?.length > 0 && lectures?.data?.batchLectures?.map((item, index) => {
                return (<>
                  <div>
                    <div className="freedemo_left">
                      <img src={playIcon} alt="playicon" />
                      <p>{course?.data?.batchName}</p>
                      <p>By: {item?.teachers[0]?.FullName}</p>
                    </div>
                    <div className="freedemo_right">
                      <img src={item?.teachers[0]?.profilePhoto} alt="mam" />
                    </div>
                  </div>
                </>)
              })}
              {/* {course?.data?.demoVideo?.length > 0 && course?.data?.demoVideo?.map((item, index) => {
                return (<>
                  <div>
                    <div className="freedemo_left">
                      <img src={playIcon} alt="playicon" />
                      <p>SHAKTI Batch for Sainik School</p>
                      <p>By: Niharika Mam</p>
                    </div>
                    <div className="freedemo_right">
                      <img src={mamImg} alt="mam" />
                    </div>
                  </div>
                </>)
              })} */}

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
          <div></div>
        </div>
      </div>
    </>
  );
};

export default CourseDetails;
