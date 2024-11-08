import React, { useContext, useEffect, useState } from "react";
import "./CourseDetails.css";
import { IoShareSocialOutline } from "react-icons/io5";
import { IoMdCalendar } from "react-icons/io";
import { IoMdTime } from "react-icons/io";
import { MdOutlineSubscriptions } from "react-icons/md";
import { MdOutlineDownloadForOffline } from "react-icons/md";
import playIcon from "../../../assets/playicon.png";
import { FaRegAddressCard } from "react-icons/fa";
import { MdOutlineRule } from "react-icons/md";
import { MdOutlineCampaign } from "react-icons/md";
import { MdOutlineNoteAlt } from "react-icons/md";
import { FaRegNoteSticky } from "react-icons/fa6";
import { CoursesData } from "../../../context/courses/Courses";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { IoCalendarOutline, IoTimer } from "react-icons/io5";
import { MdOutlineTrackChanges } from "react-icons/md";
import TeacherPopup from "../../../components/Teacher_Popup/TeacherPopup";
import CloseIcon from "@mui/icons-material/Close";

import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CancelIcon from "@mui/icons-material/Cancel";
import { FaFacebookSquare } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { FaWhatsappSquare } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import VideoPlayer from "../../../components/VideoPlayer/VideoPlayer";
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
} from "react-share";
import NewAccordian from "../../../components/Accordian/NewAccordian";
import BeforePurchaseClass from "./before_purchase_classes/BeforePurchaseClass";
import BeforePurchaseLecture from "./before_purchase_lecture/BeforePurchaseLecture";
import BeforePurchaseTabs from "./before_purchase_tabs/BeforePurchaseTabs";

const CourseDetails = ({ from, list }) => {
  const { subCategorySlug } = useParams();
  const {
    getBatchDetailsById,
    course,
    getLecturesByBatchId,
    lectures,
    staff,
    getAllStaff,
  } = useContext(CoursesData);
  const [showPopup, setShowPopup] = useState(false);
  const [size, setSize] = useState(0);

  const [count, setCount] = useState(6);
  const [staffData, setstaffData] = useState(null);

  useEffect(() => {
    //batch-details
    getBatchDetailsById(subCategorySlug);
    getLecturesByBatchId(subCategorySlug);
    getAllStaff();
    // getLecturesByBatchId(subCategorySlug);
    // setStickyNav(false);
  }, []);

  const handleClick = (to) => {
    if (to == "forward" && count <= staff?.data?.length) {
      setSize(size - 150);
      setCount(count + 1);
    } else if (to == "backward" && count > 6) {
      setSize(size + 150);
      setCount(count - 1);
    }
  };

  const validity = ["6", "12", "18", "24"];

  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("info");
  const handleClickScroll = () => {
    const element = document.getElementById("emi");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const [showDemoVideo, setShowDemoVideo] = useState(false);
  const [demoVideo, setDemoVideo] = useState("");

  const [showShareModal, setShowShareModal] = useState(false);
  const [showShareModalLink, setShowShareModalLink] = useState("");

  const [show, setShow] = useState({
    classes: false,
    home: true,
    lecture: false,
  });

  let title = "Start preparing today ";

  //validity

  const location = useLocation();
  const [selectedValidity, setSelectedValidity] = useState({});

  useEffect(() => {
    if (course) {
      if (course?.data?.validities?.length > 0) {
        setSelectedValidity(
          course?.data?.validities[course?.data?.validities?.length - 1]
        );
        if (location?.state?.selectedValidity) {
          setSelectedValidity(location?.state?.selectedValidity);
        }
      } else {
        setSelectedValidity({
          id: "",
          salePrice: course?.data?.discount,
          regularPrice: course?.data?.amount,
        });
      }
    }
  }, [course]);

  //subject
  const [subjectId, setSubjectId] = useState(false);
  return (
    <>
      <Toaster />
      {showShareModal && (
        <div className="share_modal_details" style={{ position: "fixed" }}>
          <CancelIcon
            className="share_modal_cancel"
            onClick={() => {
              setShowShareModal(false);
            }}
          />
          {/* <div className="text_share_modal">{showShareModalLink}</div> */}
          <div className="share_platforms">
            <div>
              {" "}
              <WhatsappShareButton
                url={showShareModalLink}
                title={title}
                separator=" : "
                className="Demo__some-network__share-button"
              >
                <FaWhatsappSquare className="link_share_icon share_wp" />{" "}
                Whatsapp
              </WhatsappShareButton>
            </div>
            <div>
              {" "}
              <TwitterShareButton
                url={showShareModalLink}
                title={title}
                separator=":"
                className="Demo__some-network__share-button"
              >
                <RiTwitterXFill className="link_share_icon " /> Twitter
              </TwitterShareButton>
            </div>
            <div>
              {" "}
              <FacebookShareButton
                url={showShareModalLink}
                title={title}
                separator=":"
                className="Demo__some-network__share-button"
              >
                <FaFacebookSquare className="link_share_icon  share_fb" />{" "}
                Facebook
              </FacebookShareButton>
            </div>
            <div
              style={{ cursor: "pointer" }}
              onClick={() => {
                navigator.clipboard.writeText(showShareModalLink);
                toast.success("Copied");
              }}
            >
              {" "}
              <ContentCopyIcon className="refer_icon refer_copy_icon" /> Copy
              Link
            </div>
          </div>
        </div>
      )}
      <div>
        {show.home && (
          <div className="after_login_course_details_wrapper">
            <div className="after_login_course_details_container">
              <div className="course_details_upperside">
                <div className="course_details_title">
                  <h1>{course?.data?.batchName}</h1>
                  {/* <div className="cd_share_icon">
                <IoShareSocialOutline />
              </div> */}
                </div>

                <div className="course_details_tabs">
                  <p
                    style={{
                      borderBottom:
                        activeSection == "info" ? "5px solid #b042f5" : "",
                      borderRadius: "5px",
                      width: "50px",
                      textAlign: "center",
                      padding: "10px",
                    }}
                    onClick={() => {
                      const element = document.getElementById(
                        "info-course-details"
                      );
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                        setActiveSection("info");
                      }
                    }}
                  >
                    Info
                  </p>
                  <p
                    style={{
                      borderBottom:
                        activeSection == "validity" ? "5px solid #b042f5" : "",
                      borderRadius: "5px",
                      width: "50px",
                      textAlign: "center",
                      padding: "10px",
                    }}
                    onClick={() => {
                      const element = document.getElementById(
                        "validity-course-details"
                      );
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                        setActiveSection("validity");
                      }
                    }}
                  >
                    Validity
                  </p>
                  <p
                    style={{
                      borderBottom:
                        activeSection == "study" ? "5px solid #b042f5" : "",
                      borderRadius: "5px",
                      width: "50px",
                      textAlign: "center",
                      padding: "10px",
                    }}
                    onClick={() => {
                      const element = document.getElementById(
                        "study-course-details"
                      );
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                        setActiveSection("study");
                      }
                    }}
                  >
                    Study
                  </p>
                  <p
                    style={{
                      borderBottom:
                        activeSection == "educators" ? "5px solid #b042f5" : "",
                      borderRadius: "5px",
                      width: "100px",
                      textAlign: "center",
                      padding: "10px",
                    }}
                    onClick={() => {
                      const element = document.getElementById(
                        "educators-course-details"
                      );
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                        setActiveSection("educators");
                      }
                    }}
                  >
                    Educators
                  </p>
                  <p
                    style={{
                      borderBottom:
                        activeSection == "faq" ? "5px solid #b042f5" : "",
                      borderRadius: "5px",
                      width: "50px",
                      textAlign: "center",
                      padding: "10px",
                    }}
                    onClick={() => {
                      const element =
                        document.getElementById("faq-course-details");
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                        setActiveSection("faq");
                      }
                    }}
                  >
                    FAQ
                  </p>
                </div>
              </div>
              <div className="course_detail_loweside">
                <div className="course_details_info" id="info-course-details">
                  <h2
                    style={{
                      borderBottom: "3px solid var(--primaryColor)",
                    }}
                  >
                    Batch Info
                  </h2>
                  <p className="info_description">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: course?.data?.description,
                      }}
                    />
                  </p>
                  <div className="course_details_data">
                    <div className="batch_start">
                      <div className="info_icon_container">
                        {" "}
                        <IoMdCalendar className="course_info_icon" />
                      </div>

                      <p className="course_para">
                        <p style={{ color: "var(--textGray)" }}>Start on</p>
                        <p>{course?.data?.startingDate}</p>
                      </p>
                    </div>
                    <div className="course_duration">
                      <div className="info_icon_container">
                        {" "}
                        <IoMdTime className="course_info_icon" />
                      </div>

                      <p className="course_para">
                        <p style={{ color: "var(--textGray)" }}>Duration</p>
                        <p>{course?.data?.validity} Months</p>
                      </p>
                    </div>
                    <div className="recorded_classes">
                      <div className="info_icon_container">
                        {" "}
                        <MdOutlineSubscriptions className="course_info_icon" />
                      </div>

                      <p className="course_para">
                        <p style={{ color: "var(--textGray)" }}>Live Classes</p>
                        {/* <p>
                      {lectures?.batchLectures?.length
                        ? lectures?.batchLectures?.length
                        : 0}
                    </p> */}
                      </p>
                    </div>
                    <div className="course_download">
                      <div className="info_icon_container">
                        {" "}
                        <a
                          href={
                            course?.data?.planner?.fileLoc == ""
                              ? null
                              : course?.data?.planner?.fileLoc
                          }
                        >
                          {" "}
                          <MdOutlineDownloadForOffline className="course_info_icon" />
                        </a>
                      </div>

                      <p className="course_para">
                        <p style={{ color: "var(--textGray)" }}>Planner</p>
                        <p>Download</p>
                      </p>
                    </div>
                  </div>
                </div>
                {course?.data?.validities?.length > 0 && (
                  <div
                    className="course_details_info"
                    id={"validity-course-details"}
                  >
                    {" "}
                    <h2
                      style={{
                        borderBottom: "3px solid var(--primaryColor)",
                      }}
                    >
                      Select Your Validity
                    </h2>
                    <div className="validity-container">
                      {course?.data?.validities?.map((item, index) => (
                        <p
                          key={index}
                          style={{
                            background:
                              item?.id == selectedValidity?.id &&
                              "var(--primaryColor)",
                            color: item?.id == selectedValidity?.id && "white",
                          }}
                          onClick={() => {
                            setSelectedValidity(item);
                          }}
                        >
                          {item?.month} Months
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                <div className="course_details_study" id="study-course-details">
                  <h2
                    style={{
                      borderBottom: "3px solid var(--primaryColor)",
                      display: "table",
                      textAlign: "center",
                      margin: "0 auto",
                    }}
                  >
                    Study Materials
                  </h2>

                  <div className="study_container">
                    <div
                      className="study_box"
                      onClick={() =>
                        setShow({ classes: true, home: false, lecture: false })
                      }
                    >
                      <FaRegAddressCard className="study_box_icon" />
                      <p>Classes</p>
                    </div>
                    <div className="study_box">
                      <MdOutlineRule className="study_box_icon" />
                      <p>Tests</p>
                    </div>
                    <div className="study_box">
                      <MdOutlineNoteAlt className="study_box_icon" />
                      <p>Notes</p>
                    </div>
                    <div className="study_box">
                      <FaRegNoteSticky className="study_box_icon" />
                      <p>DPP’s</p>
                    </div>
                    <div className="study_box">
                      <MdOutlineCampaign className="study_box_icon" />
                      <p>Announc</p>
                    </div>
                  </div>
                </div>

                <div className="course_details_demo_videos">
                  <h2
                    style={{
                      borderBottom: "3px solid var(--primaryColor)",
                      display: "table",
                      textAlign: "center",
                      margin: "0 auto",
                    }}
                  >
                    Free Demo Videos
                  </h2>

                  {showDemoVideo && (
                    <div className="demo-video-modal">
                      <CloseIcon
                        className="demo-video-close-icon"
                        onClick={() => {
                          setShowDemoVideo(false);
                        }}
                      />
                      {
                        demoVideo == "" ? (
                          <div className="demo_video"> Video Not Available</div>
                        ) : (
                          <VideoPlayer
                            link={demoVideo}
                            type="Recorded"
                            title="Demo Videos"
                          />
                        )
                        //  <ReactPlayer
                        //   url={demoVideo}
                        //   controls={false}
                        //   width="100%"
                        //   height="50vh"
                        // />
                      }
                    </div>
                  )}
                  <div className="free_demo_videos">
                    {course?.data?.demoVideo?.map((item, index) => {
                      return (
                        <div
                          className="free_demo_videos_container"
                          key={index}
                          onClick={() => {
                            setDemoVideo(item);
                            setShowDemoVideo(true);
                          }}
                        >
                          <div className="freedemo_left">
                            <img
                              src={playIcon}
                              onClick={() => {
                                // window.open(item?.demoVideo);
                              }}
                              style={{ cursor: "pointer" }}
                              alt="playicon"
                            />
                            <p>{course?.data?.batchName}</p>
                            {/* <p>By: {item?.name}</p> */}
                          </div>
                          <div className="freedemo_right">
                            {/* <img
                        style={{ height: "200px" }}
                        src={item?.profilePhoto}
                        alt="mam"
                      /> */}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div
                  id="educators-course-details"
                  className="course_details_educators"
                  style={{ background: "white" }}
                >
                  <h2
                    style={{
                      borderBottom: "3px solid var(--primaryColor)",
                      display: "table",
                      textAlign: "center",
                      margin: "0 auto",
                    }}
                  >
                    Top Educators
                  </h2>

                  {/* <div className="explore_heading_arrow_box">
                <div>
                  <KeyboardArrowLeftIcon
                    fontSize="large"
                    onClick={() => handleClick("backward")}
                    className="explore_left_icon"
                  />

                  <KeyboardArrowRightIcon
                    fontSize="large"
                    className="explore_right_icon"
                    onClick={() => handleClick("forward")}
                  />
                </div>
              </div> */}

                  <div className="educators afterlogin-educators">
                    {course?.data?.teachers?.map((item, index) => (
                      <div
                        className="educator_profile"
                        key={index}
                        style={{
                          translate: `${size}px 0px`,
                          transition: "all 0.5s",
                        }}
                      >
                        <img src={item?.profilePhoto} alt="profile" />
                        <div className="details">
                          <p className="name">{item?.name}</p>
                          {/* <p className="std_count">10 Selections</p> */}
                          <p className="sub">
                            {item?.subject.toString().split(",")[0]}
                          </p>

                          <button
                            onClick={() => {
                              setstaffData(item);
                              setShowPopup(true);
                            }}
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="course_details_faq" id="faq-course-details">
                  {course?.data?.faqs?.length > 0 && (
                    // <Faq data={course?.data?.faqs} staticData={false} />
                    <NewAccordian
                      data={course?.data?.faqs}
                      staticData={false}
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="course_details_right_course">
              <div className="quality_course_box ">
                <div className="course_box_upper">
                  <h1 style={{ textOverflow: "ellipsis" }}>
                    {course?.data?.batchName}
                  </h1>

                  <div
                    className="share_box_container"
                    onClick={() => {
                      setShowShareModal(!showShareModal);
                      setShowShareModalLink(
                        `${window.location.host}
                  /${course?.data?.categoryDetails?.slug || "category"}/${
                          subCategorySlug || "batch-name"
                        }`
                      );
                    }}
                  >
                    <IoShareSocialOutline />
                  </div>
                </div>
                <img
                  src={course?.data?.banner}
                  alt="posterImg"
                  height={150}
                  width={400}
                />
                <div className="course_box_description">
                  <h1>
                    {/* {item.batchName?.slice(0, 25)}
                  {item.batchName?.length > 25 ? "..." : ""} */}
                  </h1>
                  <p
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <MdOutlineTrackChanges />
                    <p>
                      Targeted Batch for {course?.data?.categoryDetails?.title}
                    </p>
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
                          {course?.data?.startingDate} ||
                        </span>{" "}
                        End on
                        <span style={{ fontWeight: "600", color: "#000" }}>
                          {" "}
                          {course?.data?.endingDate}
                        </span>
                      </span>
                    </span>
                  </p>

                  <p className="price_discount">
                    {!course?.data?.paid && (
                      <p className="course_price">Free</p>
                    )}

                    {course?.data?.paid && (
                      <p className="course_price">
                        {/* ₹{course?.data?.discount} */}₹
                        {selectedValidity?.salePrice}
                        <span>
                          <del> ₹{selectedValidity?.regularPrice}</del>
                        </span>
                      </p>
                    )}

                    {course?.data?.paid && (
                      <p className="course_discount">
                        {(
                          ((selectedValidity?.regularPrice -
                            selectedValidity?.salePrice) /
                            selectedValidity?.regularPrice) *
                          100
                        ).toFixed(0)}
                        % Off
                      </p>
                    )}
                  </p>
                </div>
                <div className="courses_buy_button">
                  <button
                    className="buy_now"
                    onClick={() => {
                      navigate(
                        `/learning/${course?.data?.categoryDetails?.slug}/${subCategorySlug}/checkout`,
                        {
                          state: {
                            selectedValidity: selectedValidity,
                          },
                        }
                      );
                    }}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>

            {showPopup && (
              <TeacherPopup data={staffData} setShowPopup={setShowPopup} />
            )}
          </div>
        )}

        {show.classes && (
          <BeforePurchaseClass setShow={setShow} setSubjectId={setSubjectId} />
        )}
        {show.lecture && (
          <BeforePurchaseTabs
            setShow={setShow}
            subjectId={subjectId}
            setSubjectId={setSubjectId}
          />
        )}
        {/* {show.lecture && <BeforePurchaseLecture setShow={setShow} subjectId={subjectId} setSubjectId={setSubjectId} />} */}
      </div>
    </>
  );
};

export default CourseDetails;
