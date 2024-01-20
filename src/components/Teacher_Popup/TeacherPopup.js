import React from "react";
import "./TeacherPopup.css";
import educator from "../../assets/profilepic/sanjay_sir.png";
import { PiGraduationCapLight } from "react-icons/pi";
import { MdOutlineClose } from "react-icons/md";

const TeacherPopup = ({ data, setShowPopup }) => {
  // console.log("Teacher Data", data)
  // const subjects = data?.subject?.toString()?.split(",");
  return (
    <>
      <div className="teacher_popup_container ">
        <div className="teacher_popup ">
          <div className="teacher_popup_upper">
            <div className="popup_left">
              <img src={data?.profilePhoto} alt="" style={{ height: "120px" }} className="faculty_pupupimg" />
            </div>
            <div className="popup_mid">
              <h2>{data?.FullName}</h2>
              {/* <p style={{ color: "var(--textGray)", fontWeight: "500" }}>
                50000+ Students Taught
              </p> */}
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
                <span>{data?.subject.toString()?.split(",")[0]}</span>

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
            {/* <h2>Experience & Expertise</h2> */}
            <h2>Expertise</h2>
            <div className="lower_popup_description">
              {/* <p>
                {subjects && subjects.map((subject, index) => (
                  <span key={index}>{subject} <br></br></span>
                ))}
              </p> */}
              <p>{data?.subject} </p>
              {/* <p>
                15+ years of UPSC teaching experience with renowned institutes
              </p> */}
              {/* <p>Mock Interview Panel list & Interview Expert</p> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TeacherPopup;
