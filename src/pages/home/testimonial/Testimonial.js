import React from "react";
import "./Testimonial.css";

const Testimonial = () => {
  return (
    <>
      <div className="testimonial_wrapper">
        <p className="primary_color testi">
          <span>━━━ </span>TESTIMONIAL
        </p>
        <h1>
          What They <span className="primary_color">Say?</span>
        </h1>
        <div className="testimonial_box_wrapper">
          <div className="testimonial_box">
            <p className="description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Scelerisque duis ultrices sollicitudin.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Scelerisque duis ultrices
              sollicitudin{" "}
            </p>
            <p className="student_name">Student Name</p>
            <p className="bio">Bio</p>
          </div>
          <div className="testimonial_box">
            <p className="description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Scelerisque duis ultrices sollicitudin.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Scelerisque duis ultrices
              sollicitudin{" "}
            </p>
            <p className="student_name">Student Name</p>
            <p className="bio">Bio</p>
          </div>
          <div className="testimonial_box">
            <p className="description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Scelerisque duis ultrices sollicitudin.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Scelerisque duis ultrices
              sollicitudin{" "}
            </p>
            <p className="student_name">Student Name</p>
            <p className="bio">Bio</p>
            <div className="stars"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Testimonial;
