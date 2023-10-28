import React from "react";
import "./FreeLive.css";
import freeliveimg from "../../../assets/freelive.png";

const FreeLive = () => {
  const free_live_classes = [{}];

  return (
    <>
      <div className="free_live_wrapper">
        <h1>
          {" "}
          <span className="free">FREE</span> &nbsp; Live Classes for Govt. Exams
          Preparation
        </h1>
        <div className="free_live">
          <div className="free_live_class_box">
            <span className="free2">FREE</span>
            <span className="free_live_name">SSC CGL English Speed Quiz</span>
            <div className="name_details">
              <div className="live_class_left_side">
                <h1>SSC CGL English Expect</h1>
                <p>
                  <span className="live_dot">🔴</span> LIVE NOW
                </p>
              </div>
              <div className="live_class_right_side">
                <img src={freeliveimg} alt="freeliveicon" />
              </div>
            </div>
            <div className="live_class_buttons">
              <button>Join This Class</button>
              <button>View Series</button>
            </div>
          </div>
          <div className="free_live_class_box">
            <span className="free2">FREE</span>
            <span className="free_live_name">SSC CGL English Speed Quiz</span>
            <div className="name_details">
              <div className="live_class_left_side">
                <h1>SSC CGL English Expect</h1>

                <p>
                  Start On: <span className="live_date">18th Sep</span>
                  <span className="live_time">8.30 AM</span>
                </p>
              </div>
              <div className="live_class_right_side">
                <img src={freeliveimg} alt="freeliveicon" />
              </div>
            </div>
            <div className="live_class_buttons">
              <button>Remind Me</button>
              <button>View Series</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FreeLive;
