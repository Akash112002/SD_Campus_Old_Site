import React from "react";
import "./OfferingCoures.css";
import { MdKeyboardArrowRight } from "react-icons/md";

const OfferingCourses = () => {
  return (
    <>
      <div className="offering-courses-wrapper">
        {" "}
        <div className="offering-courses-container">
          <div className="offering-courses-upper">
            <div>
              {" "}
              <h1>Offering Courses for UP Police </h1>
              <p>Let’s start with these most popular courses</p>
            </div>

            <button>
              View All
              <MdKeyboardArrowRight />
            </button>
          </div>
          <p style={{ border: "1px solid #efefef" }}></p>
          <div className="offering-courses-lower">COURSES</div>
        </div>
      </div>
    </>
  );
};

export default OfferingCourses;
