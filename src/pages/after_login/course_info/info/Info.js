import React, { useContext, useEffect, useState } from "react";
import "./Info.css";
import { MdOutlineFileDownload } from "react-icons/md";
import infoPoster from "../../../../assets/courseInfoposter.png";
import VideoBox from "../../../../components/YT_Video_Box/VideoBox";
import Educators from "../../../../components/Educators/Educators";
import Wrapper from "../../../../components/Wrapper/Wrapper";
import { useNavigate } from "react-router-dom";
import LectureVideos from "../../../../components/LectureVideos/LectureVideos";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import TopEducators from "../../../home/topEducators/TopEducators";
import { Toaster } from "react-hot-toast";
import TodayClasses from "../../home/today_classes/TodayClasses";
import UpcomingClasses from "../../home/upcoming_classes/UpcomingClasses";
import { UpcomingOutlined } from "@mui/icons-material";
import { CoursesData } from "../../../../context/courses/Courses";

const Info = ({ data }) => {
  const [expanded, setExpanded] = useState(false);
  const { todayClasses, getTodayClasses } = useContext(CoursesData)

  useEffect(() => {

    getTodayClasses()
  }, [])

  const toggleAccordion = () => {
    setExpanded(!expanded);
  };

  const navigate = useNavigate();
  if (!localStorage.getItem("isLoggedIn")) {
    navigate("/login");
  }
  return (
    <>
      <Toaster />
      <div className="info_wrapper">
        <div className={`info_container ${expanded ? "expanded" : ""}`}>
          <div className="info_upper">
            <h2>Course Description</h2>
            {/* <div className="laptop_btn">
              {" "}
              <button
                style={{ display: "flex", alignItems: "center", gap: "5px" }}
              >
                <MdOutlineFileDownload size={18} />
                <a href={data?.planner?.fileLoc} download="My_File.pdf">
                  {" "}
                  Download Course Planner{" "}
                </a>
              </button>
              {!expanded ? <KeyboardArrowDownIcon sx={{ color: '#b042f5' }} onClick={toggleAccordion} /> : <KeyboardArrowUpIcon sx={{ color: '#b042f5' }} onClick={toggleAccordion} />}
            </div> */}
          </div>

          <div>
            <p
              style={{
                border: "1px solid #efefef",
                marginTop: "1rem",
                marginBottom: "1rem",
              }}
            ></p>

            <div className="info_lower">
              {/* <img src={data?.banner} alt="poster" /> */}

              <div className="info_description">
                <p>Start Date : {data?.startingDate}</p>
                <p> Duration : {data?.duration} Days </p>
                <p>Batch Details:</p>

                <div
                  className="course_description"
                  dangerouslySetInnerHTML={{ __html: data?.description }}
                />
                <div className="phone_btn">
                  <button
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <MdOutlineFileDownload size={18} />
                    <a href={data?.planner?.fileLoc} download="My_File.pdf">
                      {" "}
                      Download Course Planner{" "}
                    </a>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          {" "}
          <TodayClasses todayClasses={data?.todayLectures} />
        </div>

        <div>
          <UpcomingClasses upcomingClasses={data?.upcomingLectures} />
        </div>
      </div>
    </>
  );
};

export default Info;
