import React from "react";
import "./TeacherPopup.css";
import ReactPlayer from "react-player";
import { PiGraduationCapLight } from "react-icons/pi";
import { MdOutlineClose } from "react-icons/md";

const TeacherPopup = ({ data, setShowPopup }) => {
  // const subjects = data?.subject?.toString()?.split(",");
  const parts = data?.qualification?.split(",");

  console.log("data", data);

  const arr = ["", "na", "NA"];

  return (
    <>
      <div className="teacher_popup_container ">
        <div className="teacher_popup ">
          <div className="teacher_popup_upper">
            <div className="popup_left">
              <img
                src={data?.profilePhoto}
                alt=""
                style={{ height: "120px" }}
                className="faculty_pupupimg"
              />
            </div>
            <div className="popup_mid">
              <h2>{data?.FullName ? data?.FullName : data.name}</h2>
              {/* <p style={{ color: "var(--textGray)", fontWeight: "500" }}>
                50000+ Students Taught
              </p> */}
              <p
                style={{
                  display: "flex",
                  alignItems: "center",
                  color: "var(--primaryColor)",
                  gap: "6px",
                  fontWeight: "500",
                }}
              >
                <PiGraduationCapLight />
                <span>
                  {data?.subject ? data?.subject.toString()?.split(",")[0] : ""}
                </span>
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
            {data?.demoVideo && data?.demoVideo !== "" ? (
              <div className="teacher_intro">
                <h2>Introduction</h2>
                <ReactPlayer
                  url={data?.demoVideo}
                  controls={false}
                  width="100%"
                  height="20vh"
                />
              </div>
            ) : (
              ""
            )}

            {!arr.includes(data?.qualification) && (
              <>
                {" "}
                <h2>Experience & Expertise</h2>
                {/* <h2>Expertise</h2> */}
                <div className="lower_popup_description">
                  {/* <p>
  {subjects && subjects.map((subject, index) => (
    <span key={index}>{subject} <br></br></span>
  ))}
</p> */}
                  {/* <p>{data?.subject} </p> */}
                  <p>
                    <ul
                      style={{
                        listStyleType: "disclosure-closed",
                        lineHeight: 2,
                      }}
                    >
                      {parts?.map((part, index) => (
                        <li style={{ listStyle: "disc" }}>
                          {part.trim()}
                          {index !== parts?.length - 1 && " "}
                        </li>
                      ))}
                    </ul>
                  </p>
                  {/* <p>Mock Interview Panel list & Interview Expert</p> */}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default TeacherPopup;
