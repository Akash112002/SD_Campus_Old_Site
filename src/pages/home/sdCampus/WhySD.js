import React from "react";
import "./WhySD.css";
import teachingimg from "../../../assets/teachingimg.png";
import tab from "../../../assets/tabview.png";
import phone from "../../../assets/phoneview.png";
import ArrowCircleRightOutlinedIcon from "@mui/icons-material/ArrowCircleRightOutlined";

const WhySD = () => {
  return (
    <>
      <div className="why_sd_wrapper">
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
            <img src={tab} alt="" className="float_device tablet" />
            <img src={phone} alt="" className="float_device phone" />
          </div>
        </div>
        <div className="right_side">
          <div className="sd_detail">
            <h1>
              Why <span className="primary_color">SD Campus?</span>
            </h1>
            <p>
              With 1.8+ Crore Students and One of the best Selection rate in
              India amongst online learning platforms, you can surely rely on us
              to excel.
            </p>
            <div className="points">
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                The best online preparation and learning environment.
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                The Most Affordable and Reliable Online Learning Platform.
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Study material (NCERT solutions, popular book solutions, solved
                questions, etc.)
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Best in class preparation model.Live doubt solution
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Crack your goal with India’s top faculty.
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Subject wise and exam wise free mock tests.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhySD;
