import React from "react";
import "./Course_Details.css";

const Course_Details = () => {
  return (
    <>
      <div className="afterlogin_course_details_wrapper">
        <div className="afterlogin_coursedetails_upper">
          <div className="afterlogin_coursedetails_left">
            <h1>Courses Description</h1>
            <p style={{ border: "1px solid black" }}></p>
            <p className="courses_description">
              <ul>
                <li>
                  {" "}
                  Offline Classes held at Student's Dream Campus, Ghaziabad
                  Classes
                </li>
                <li>
                  will be taught in Hinglish medium Study Material will be
                  provided
                </li>
                <li>
                  {" "}
                  with the course Doubt will be resolved at the centre. Weekly
                  test
                </li>
                <li>
                  {" "}
                  will be conduct Hostel and Mess fee is included in Batch fees
                </li>
                <li>
                  {" "}
                  Classes will be start from 1st February Daily Problem Practice
                </li>
                <li>
                  {" "}
                  will be provided after class. Featuring Exclusive Career
                  Guidance
                </li>
                <li>
                  {" "}
                  Session with Yogendra Sir Exclusive Q&A Sessions with AgniVeer
                </li>
                <li>
                  Experts We will cover English, Quantitative Aptitude,
                  Reasoning,
                </li>
                <li>
                  GK, Science, Physics and Computer Weekly schedule will be
                  provided
                </li>
              </ul>
            </p>
          </div>
          <div className="afterlogin_coursedetails_right">BUY NOW</div>
        </div>
      </div>
    </>
  );
};

export default Course_Details;
