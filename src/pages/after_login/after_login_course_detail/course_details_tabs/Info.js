import React from "react";
import { IoMdCalendar, IoMdTime } from "react-icons/io";
import {
  MdOutlineDownloadForOffline,
  MdOutlineSubscriptions,
} from "react-icons/md";

const Info = ({ course }) => {
  return (
    <>
      <div>
        {" "}
        <div className="course_details_info" id="info-course-details">
          <h2
            style={{
              borderBottom: "3px solid var(--primaryColor)",
            }}
          >
            Batch Info
          </h2>
          <p className="info_description1">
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
      </div>
    </>
  );
};

export default Info;
