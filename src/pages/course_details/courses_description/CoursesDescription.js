import React from "react";
import "./CoursesDescription.css";
import { BsArrowRight } from "react-icons/bs";

const CoursesDescription = ({ course }) => {
  const strippedString = course?.description.replace(/(<([^>]+)>)/gi, "");

  return (
    <>
      <div className="courses_description_wrapper" data-aos="fade-right">
        <div className="courses_description_container">
          <div className="course_description_left">
            <div className="course_description">
              <h1>Courses Description</h1>
              <p style={{ border: "1px solid #dfdfdf", marginTop: "1rem" }}></p>
              <p dangerouslySetInnerHTML={{ __html: course?.description }}></p>
              <p>
                {" "}
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an unknown printer took a galley
                of type and scrambled it to make a type specimen book.
              </p>
            </div>
          </div>
          <div className="course_description_right">
            <div className="free_counselling">
              <div className="free_counselling_box">
                <div className="free_counselling_up">
                  <h2>Get Free Counselling</h2>
                  <p>
                    Please fill up the below form and we will contact you in
                    next 1 hours!
                  </p>
                </div>
                <p style={{ border: "1px solid #efefef" }}></p>
                <div className="free_counselling_down">
                  <input placeholder="Enter Full Name Here*" />
                  <input placeholder="Enter Your Mobile No.*" />
                  {/* <input placeholder="Select Courses" /> */}

                  <select id="selectBox" className="custom_select">
                    <option value="">Select Courses</option>
                    <option value="option1">Option 1</option>
                    <option value="option2">Option 2</option>
                    <option value="option3">Option 3</option>
                  </select>
                  <div className="custom-arrow"></div>

                  <input
                    placeholder="Tell Us what you Need..."
                    className="input_description"
                  />
                </div>
                <p className="try_free_classes">
                  Try Free Classes <BsArrowRight />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <p className="course_description">{strippedString}</p> */}
    </>
  );
};

export default CoursesDescription;
