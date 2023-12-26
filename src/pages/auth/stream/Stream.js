import React from "react";
import "./Stream.css";
import police from "../../../assets/login/police.png";
import civil from "../../../assets/login/civil.png";
import entrance from "../../../assets/login/entrance.png";
import railway from "../../../assets/login/railway.png";
import ssc from "../../../assets/login/ssc.png";
import teacher from "../../../assets/login/teacher.png";
import Wrapper from "../../../components/Wrapper/Wrapper";

const Stream = () => {
  const stream = [
    {
      title: "Police Exam",
      img: police,
    },
    {
      title: "SSC Exam",
      img: ssc,
    },
    {
      title: "Teacher Exam",
      img: teacher,
    },
    {
      title: "Entrance Exam",
      img: entrance,
    },
    {
      title: "Civil Exam",
      img: civil,
    },
    {
      title: "Railway Exam",
      img: railway,
    },
  ];

  return (
    <>
      <div className="stream_wrapper">
        <div className="lang_wrapper">
          <h2>Choose your medium</h2>
          <div className="lang_container">
            <div className="english">
              <p className="lang">A</p>
              <p>English</p>
            </div>
            <div className="hindi">
              <p className="lang">अ</p>
              <p>Hindi</p>
            </div>
          </div>
        </div>

        <div className="select_stream">
          <h2>Select your stream</h2>
          <div className="stream_container">
            {stream.map((item, index) => (
              <div className="stream_box" key={index}>
                <img src={item.img} alt="" />
                <p>{item.title}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="stream_btn">
          <button>Save & Continue</button>
        </div>
      </div>
    </>
  );
};

export default Stream;
