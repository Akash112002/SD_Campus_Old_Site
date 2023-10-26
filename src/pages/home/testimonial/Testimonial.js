import React from "react";
import "./Testimonial.css";

const Testimonial = () => {
  return (
    <>
      <div className="testimonial_wrapper">
        <p className="primary_color">
          <span className="line"></span>
          TESTIMONIAL
        </p>
        <h1>
          What They <span className="primary_color">Say?</span>
        </h1>
        <div className="testimonial_box_wrapper">
          <div className="testimonial_box">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Scelerisque duis ultrices sollicitudin.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Scelerisque duis ultrices
              sollicitudin{" "}
            </p>
            <p>Student Name</p>
            <p>Bio</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Testimonial;
