import React from "react";
import "./Testimonial.css";
import StarOutlinedIcon from "@mui/icons-material/StarOutlined";
import upperquote from "../../../assets/upperquote.png";
import lowerquote from "../../../assets/lowerquote.png";

const Testimonial = () => {
  return (
    <>
      <div className="testimonial_wrapper">
        <p className="primary_color testi">
          <span style={{ marginRight: "20px" }}>━━━ </span>
          TESTIMONIAL
        </p>
        <h1>
          What They <span className="primary_color">Say?</span>
        </h1>
        <div className="testimonial_box_wrapper">
          <div className="testimonial_box">
            <p className="testimonial_description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Scelerisque duis ultrices sollicitudin.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Scelerisque duis ultrices
              sollicitudin .
            </p>
            <p className="student_name">Student Name</p>
            <p className="bio">Bio</p>
            <div className="stars">
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
            </div>
            <img src={upperquote} alt="quote" className="upper_quote" />
            <img src={lowerquote} alt="quote" className="lower_quote" />
          </div>
          <div className="testimonial_box">
            <p className="testimonial_description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Scelerisque duis ultrices sollicitudin.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Scelerisque duis ultrices
              sollicitudin .
            </p>
            <p className="student_name">Student Name</p>
            <p className="bio">Bio</p>
            <div className="stars">
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
            </div>
            <img src={upperquote} alt="quote" className="upper_quote" />
            <img src={lowerquote} alt="quote" className="lower_quote" />
          </div>
          <div className="testimonial_box">
            <p className="testimonial_description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Scelerisque duis ultrices sollicitudin.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Scelerisque duis ultrices
              sollicitudin .
            </p>
            <p className="student_name">Student Name</p>
            <p className="bio">Bio</p>
            <div className="stars">
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
              <StarOutlinedIcon style={{ color: "#FCA120 " }} />
            </div>
            <img src={upperquote} alt="quote" className="upper_quote" />
            <img src={lowerquote} alt="quote" className="lower_quote" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Testimonial;
