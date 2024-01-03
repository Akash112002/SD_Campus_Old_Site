import React from "react";
import "./WhySD.css";
import teachingimg from "../../../assets/teachingimg.png";
import tab from "../../../assets/tabview.png";
import phone from "../../../assets/phoneview.png";
import ArrowCircleRightOutlinedIcon from "@mui/icons-material/ArrowCircleRightOutlined";

const WhySD = () => {
  return (
    <>
      <div className="why_sd_wrapper" data-aos="fade-right">
        <div className="left_side">
          <div className="frame_cont">
            <iframe
              id="frame"
              src="https://www.youtube.com/embed/88p3XuyAFMs?si=YCQ8quufBbn8u0EW"
              title="YouTube video player"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
            ></iframe>
          </div>
          <div>
            {/* <img src={tab} alt="" className="float_device tablet" />
            <img src={phone} alt="" className="float_device phone" /> */}
          </div>
        </div>
        <div className="right_side">
          <div className="sd_detail">
            <h1>
              Why <span className="primary_color">SD Campus?</span>
            </h1>
            <p>
              SD Campus is India’s premier learning platform for students in
              classes 6 to 12. We provide affordable access to education with a
              commitment to excellence. At SD Campus, we take pride in being
              more than just an EdTech company.
              <br></br>
              <strong>We Provide</strong>
            </p>
            <div className="points">
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Live & Scheduled Lectures
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Live One to One Doubt Solving Sessions
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Daily Practice Papers
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Expert Faculty Team
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Subject Wise Mock Test
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Complete Structured Study Material
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Individual Progress Tracking
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Comprehensive Syllabus Coverage & Practice
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhySD;
