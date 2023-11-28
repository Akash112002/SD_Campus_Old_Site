import React, { useContext, useEffect } from "react";
import "./FreeLive.css";
import freeliveimg from "../../../assets/freelive.png";
import { CoursesData } from "../../../context/courses/Courses";
import NotFound from "../../../components/NotFound/NotFound";
import { FaLock } from "react-icons/fa";
import { FaUnlockKeyhole } from "react-icons/fa6";

import { IoNotifications } from "react-icons/io5";
import { FaCirclePlay } from "react-icons/fa6";
const FreeLive = ({ Id }) => {
  const free_live_classes = [
    {
      class_name: "SSC CGL English Quiz",
      class_title: "SSC CGL English Quiz",
      date: "18th Sep",
      time: "8:30 PM",
      button_1: "Remind Me",
      button_2: "View Series",
      teacher_name: "XYZ Sir",
    },
  ];

  const { getLecturesByBatchId, lectures } = useContext(CoursesData);

  useEffect(() => {
    getLecturesByBatchId(Id);
  }, []);

  // console.log('line65', lectures)
  return (
    <>
      <div className="free_live_wrapper" data-aos="fade-right">
        <h1>
          <span className="free">FREE</span> &nbsp; Free Live Classes for
          Competitive Exams Preparation
        </h1>
        <div className="free_live">
          {/* <div className="free_live_class_box">
            <span className="free2">FREE</span>&nbsp;
            <span className="free_live_name">SSC CGL English Speed Quiz</span>
            <div className="name_details">
              <div className="live_class_left_side ">
                <h1>SSC CGL English Expect</h1>
                <p>
                  <span className="live_dot">🔴</span>&nbsp; &nbsp;
                  <span className="live_now">LIVE NOW</span>
                </p>
              </div>
              <div className="live_class_right_side">
                <img src={freeliveimg} alt="freeliveicon" />
              </div>
            </div>
            <div className="live_class_buttons">
              <button className="join_class">Join This Class</button>
              <button>View Series</button>
            </div>
          </div> */}

          {/* {free_live_classes.map((item, index) => ( */}
          {lectures?.data?.length > 0 ? (
            lectures?.data?.map((item, index) => (
              <div className="free_live_class_box">
                <span className="free2">{index === 0 ? "FREE" : "PAID"}</span>
                &nbsp;
                <span className="free_live_name">{item?.subjects}</span>
                <div className="name_details">
                  <div
                    className="live_class_left_side"
                    style={{ overflow: "hidden" }}
                  >
                    <h1>
                      {item?.name?.slice(0, 100)}{" "}
                      {/* {item?.name?.length > 90 ? "..." : ""} */}
                    </h1>

                    <p style={{ width: "100%" }}>
                      Start On: &nbsp;
                      <span className="live_date">
                        {item?.startingDate?.date}
                      </span>
                      <span className="live_time">
                        {item?.startingDate?.time}
                      </span>
                    </p>
                  </div>
                  <div className="live_class_right_side">
                    <img src={freeliveimg} alt="freeliveicon" />
                  </div>
                </div>
                <div className="live_class_buttons">
                  {index === 0 ? (
                    <button
                      style={{
                        color: "var(--primaryColor)",
                        border: "1px solid var(--primaryColor)",
                        display: "flex",
                        alignItems: "center",
                        gap: "5px",
                      }}
                    >
                      <FaUnlockKeyhole /> Lecture {index}
                    </button>
                  ) : (
                    <button
                      style={{
                        color: "var(--primaryColor)",
                        border: "1px solid var(--primaryColor)",
                      }}
                    >
                      <FaLock /> Lecture {index}
                    </button>
                  )}

                  {index === 0 ? (
                    <button
                      style={{
                        color: "var(--primaryColor)",
                        border: "1px solid var(--primaryColor)",
                        display: "flex",
                        alignItems: "center",
                        gap: "5px",
                      }}
                      onClick={() => window.open(`${item?.link}`, "_blank")}
                    >
                      <FaCirclePlay /> Watch Demo
                    </button>
                  ) : (
                    <button>
                      <IoNotifications /> Remind me
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <NotFound title={"Free live Classes"} />
          )}
        </div>
      </div>
    </>
  );
};

export default FreeLive;
