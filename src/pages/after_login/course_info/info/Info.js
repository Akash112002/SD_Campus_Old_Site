import React from "react";
import "./Info.css";
import { MdOutlineFileDownload } from "react-icons/md";
import infoPoster from "../../../../assets/courseInfoposter.png";
import VideoBox from "../../../../components/YT_Video_Box/VideoBox";
import Educators from "../../../../components/Educators/Educators";
import Wrapper from "../../../../components/Wrapper/Wrapper";


const Info = ({ data }) => {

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
                <a href={data?.planner?.fileLoc} download="My_File.pdf">  Download Course Curriculam </a>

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
            <img src={data?.banner} alt="poster" />

            <div className="info_description">
              <p>Start Date : {data?.startingDate}</p>
              <p> Duration : {data?.duration} </p>
              <p>Batch Details:</p>

              <div
                className="course_description"
                dangerouslySetInnerHTML={{ __html: data?.description }}
              />
              {/* <ol>
                <li>
                  The Batch is Completely based on the syllabus of Chandigarh
                  JBT PRT 2023.
                </li>
                <li>
                  {" "}
                  The best faculties in India will cover the full syllabus of
                  each subject General Awareness Reasoning Ability Arithmetical
                  and Numerical Ability Teaching Aptitude Information &
                  Communication Technology (ICT) Test of Punjabi Language and
                  Comprehension Test of Hindi Language
                </li>
                <li>
                  Comprehension Test of English Language and Comprehension
                  Mathematics General Science Social Science. All the classes
                  will be live only on our SD Campus App In-depth explanation of
                  all the topics.{" "}
                </li>
                <li>
                  Classes will be held 6 days a week, each class duration will
                  be 1 hour
                </li>
                <li>
                  Class notes will be uploaded on the SD Campus App in the batch
                  in PDF Format.
                </li>
                <li>
                  Chapter Wise Practice Sheet Will be provided at the end of the
                  chapter Classes will start from 28 Nov 2023
                </li>
                <li>The syllabus will be completed by 15 Feb 2024</li>
                <li>
                  Weekly Doubt Session will be held on SD Campus Application
                  Regular
                </li>
                <li>
                  {" "}
                  test will held in the SD Campus App Daily Practice Problem
                  will be provided
                </li>
              </ol> */}
              <div className="phone_btn">
                <button
                  style={{ display: "flex", alignItems: "center", gap: "5px" }}
                >
                  <MdOutlineFileDownload size={18} />
                  Download Course Curriculam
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
          <VideoBox yt_title="Free Learning" view="View All" />
        </div>
      </div>
    </>
  );
};

export default Info;
