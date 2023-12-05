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
              With our Expert Faculties & high quality content strategy make
              students crack any exam. You can surely Rely on us to excel.
            </p>
            <div className="points">
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                India’s Loved Faculties
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Selection approached content
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Subject wise & exam wise Free Test
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Best in class doubt solution
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                All Competitive exam Study Material
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Exam Oriented Test Series
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhySD;
