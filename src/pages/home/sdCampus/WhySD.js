import React from "react";
import "./WhySD.css";
import teachingimg from "../../../assets/teachingimg.png";
import tab from "../../../assets/tabview.png";
import phone from "../../../assets/phoneview.png";
import ArrowCircleRightOutlinedIcon from "@mui/icons-material/ArrowCircleRightOutlined";

const WhySD = () => {
  return (
    <>
      <div className="why_sd_wrapper" data-aos="fade-up">
        <div className="left_side" data-aos="fade-up">
          <div className="frame_cont">
            <iframe
              id="frame"
              // https://www.youtube.com/watch?v=uYFJYzqQqrA
              src="https://www.youtube.com/embed/uYFJYzqQqrA"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
          <div>
            {/* <img src={tab} alt="" className="float_device tablet" />
            <img src={phone} alt="" className="float_device phone" /> */}
          </div>
        </div>
        <div className="right_side" data-aos="fade-up">
          <div className="sd_detail">
            <h1>
              Why <span className="primary_color">SD Campus?</span>
            </h1>
            <p>
              SD Campus Is India’s Premier Learning Platform For Students In
              Classes 6 To 12. We Provide Affordable Access To Education With A
              Commitment To Excellence.
              {/* <br></br>
              <strong>We Provide</strong> */}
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
              {/* <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Subject Wise Mock Test
              </p> */}
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Complete Structured Study Material
              </p>
              {/* <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Individual Progress Tracking
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Comprehensive Syllabus Coverage & Practice
              </p> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhySD;
