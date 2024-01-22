import React from "react";
import "./Info.css";
import { MdOutlineFileDownload } from "react-icons/md";
import infoPoster from "../../../../assets/courseInfoposter.png";
import VideoBox from "../../../../components/YT_Video_Box/VideoBox";
import Educators from "../../../../components/Educators/Educators";
import Wrapper from "../../../../components/Wrapper/Wrapper";
import { useNavigate } from "react-router-dom";

const Info = ({ data }) => {

  const navigate = useNavigate()
  if (!localStorage.getItem('isLoggedIn')) {
    navigate('/login')
  }
  return (
    <>
      <div className="info_wrapper">
        <div className="info_container">
          <div className="info_upper">
            <h2>Course Description</h2>
            <div className="laptop_btn">
              {" "}
              <button
                style={{ display: "flex", alignItems: "center", gap: "5px" }}

              >
                <MdOutlineFileDownload size={18} />
                <a href={data?.planner?.fileLoc} download="My_File.pdf">  Download Course Planner </a>

              </button>
            </div>
          </div>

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
                  style={{ display: "flex", alignItems: "center", gap: "5px" }}
                >
                  <MdOutlineFileDownload size={18} />
                  <a href={data?.planner?.fileLoc} download="My_File.pdf">  Download Course Planner </a>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="know_your_teachers">
          <h2>Know Your Teachers</h2>
          <Educators list={data?.teacher} from='Course Details' />{" "}
        </div>

        <div>
          <VideoBox yt_title="Free Learning" />
        </div>
      </div>
    </>
  );
};

export default Info;
