import React, { useContext, useEffect } from "react";
import "./FreeLive.css";
import freeliveimg from "../../../assets/freelive.png";
import { CoursesData } from "../../../context/courses/Courses";
import NotFound from "../../../components/NotFound/NotFound";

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
    {
      class_name: "SSC CGL English Quiz",
      class_title: "SSC CGL English Quiz",
      date: "18th Sep",
      time: "8:30 PM",
      button_1: "Remind Me",
      button_2: "View Series",
      teacher_name: "XYZ Sir",
    },
    {
      class_name: "SSC CGL English Quiz",
      class_title: "SSC CGL English Quiz",
      date: "18th Sep",
      time: "8:30 PM",
      button_1: "Remind Me",
      button_2: "View Series",
      teacher_name: "XYZ Sir",
    },
    {
      class_name: "SSC CGL English Quiz",
      class_title: "SSC CGL English Quiz",
      date: "18th Sep",
      time: "8:30 PM",
      button_1: "Remind Me",
      button_2: "View Series",
      teacher_name: "XYZ Sir",
    },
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
          <span className="free">FREE</span> &nbsp; Live Classes for Govt. Exams
          Preparation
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
                <span className="free2">FREE</span>&nbsp;
                <span className="free_live_name">
                  {item?.name?.slice(0, 30)}{" "}
                  {item?.name?.length > 30 ? "..." : ""}
                </span>
                <div className="name_details">
                  <div
                    className="live_class_left_side"
                    style={{ overflow: "hidden" }}
                  >
                    <h1>
                      {item?.name?.slice(0, 50)}{" "}
                      {item?.name?.length > 30 ? "..." : ""}
                    </h1>

                    <p>
                      Start On: &nbsp;
                      <span className="live_date">18th Sep</span>
                      <span className="live_time">8.30 AM</span>
                    </p>
                  </div>
                  <div className="live_class_right_side">
                    <img src={freeliveimg} alt="freeliveicon" />
                  </div>
                </div>
                <div className="live_class_buttons">
                  <button
                    style={{
                      color: "var(--primaryColor)",
                      border: "1px solid var(--primaryColor)",
                    }}
                  >
                    Remind Me
                  </button>
                  <button>View Series</button>
                </div>
              </div>
            ))
          ) : (
            <NotFound />
          )}
        </div>
      </div>
    </>
  );
};

export default FreeLive;
