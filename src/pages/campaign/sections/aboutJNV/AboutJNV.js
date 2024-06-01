import React from "react";
import "./AboutJNV.css";
import jnvImg from "../../../../assets/campaign/aboutJNV.png";

const AboutJNV = () => {
  const modalsShown = localStorage.getItem("modalsShownForCounselling");
  return (
    <>
      <div className="about_jnv_container">
        <div className="about_jnv_left">
          <h1>
            What is Sainik / JNV / RMS/ RIMC School Entrance exam preparation?
          </h1>
          <p>
            {" "}
            Sainik Schools, Jawahar Navodaya Vidyalayas (JNV), Rashtriya
            Military Schools (RMS) and Rashtriya Indian Military College (RIMC)
            are renowned institutions in India that provide quality education
            along with disciplined teaching, leadership and academic excellence.
          </p>

          <p>
            Preparing for admission to these schools requires a good approach
            due to the competitive nature of the exam.
          </p>
          <button
            onClick={() => {
              // window.location.href = ""
              localStorage.setItem("modalsShownForCounselling", "true");
            }}
          >
            Book Free Demo!
          </button>
        </div>
        <div className="about_jnv_right">
          <img src={jnvImg} alt="" />
        </div>
      </div>
    </>
  );
};

export default AboutJNV;
