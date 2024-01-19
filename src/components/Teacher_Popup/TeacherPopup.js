import React from "react";
import "./TeacherPopup.css";
import educator from "../../assets/profilepic/sanjay_sir.png";
import { PiGraduationCapLight } from "react-icons/pi";
import { MdOutlineClose } from "react-icons/md";

const TeacherPopup = ({ setShowPopup }) => {
  return (
    <>
      <div className="teacher_popup_container ">
        <div className="teacher_popup ">
          <div className="teacher_popup_upper">
            <div className="popup_left">
              <img src={educator} alt="" />
            </div>
            <div className="popup_mid">
              <h2>Sanjay Sir</h2>
              <p style={{ color: "var(--textGray)", fontWeight: "500" }}>
                50000+ Students Taught
              </p>
              <p
                style={{
                  display: "flex",
                  alignItems: "center",
                  color: "var(--secondaryColor)",
                  gap: "6px",
                  fontWeight: "500",
                }}
              >
                <PiGraduationCapLight />
                <span>Subject Name</span>
              </p>
            </div>
            <div className="popup_right">
              <MdOutlineClose
                onClick={() => setShowPopup(false)}
                className="popup_close_icon"
              />
            </div>
          </div>
          <div className="teacher_popup_lower">
            <h2>Experience & Expertise</h2>
            <div className="lower_popup_description">
              <p>Renowned Faculty of Science & Technology</p>
              <p>
                15+ years of UPSC teaching experience with renowned institutes
              </p>
              <p>Mock Interview Panel list & Interview Expert</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TeacherPopup;
