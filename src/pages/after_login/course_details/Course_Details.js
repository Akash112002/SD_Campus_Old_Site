import React, { useContext, useEffect, useState } from "react";
import "./Course_Details.css";

const Course_Details = () => {
  return (
    <>
      <div className="afterlogin_course_details_wrapper">
        <div className="afterlogin_coursedetails_upper">
          <div className="afterlogin_coursedetails_left">
            <h1>Course Description</h1>
            <p style={{ border: "1px solid black" }}></p>
          </div>
          <div className="afterlogin_coursedetails_right"></div>
        </div>
      </div>
    </>
  );
};

export default Course_Details;
