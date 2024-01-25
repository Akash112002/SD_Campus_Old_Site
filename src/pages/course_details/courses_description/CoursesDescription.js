import React, { useContext, useState } from "react";
import "./CoursesDescription.css";
import { BsArrowRight } from "react-icons/bs";
import { CoursesData } from "../../../context/courses/Courses";
import toast, { Toaster } from "react-hot-toast";

const CoursesDescription = ({ course, category }) => {
  const strippedString = course?.description.replace(/(<([^>]+)>)/gi, "");
  const { postCTA } = useContext(CoursesData)
  // console.log('COURSE', course)
  const [userDetails, setUserDetails] = useState({
    fullName: '',
    phoneNumber: '',
    msg: '',

  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    // setUserDetails(value)
    setUserDetails((prev) => ({ ...prev, [name]: value }));
  };

  const sendCTA = () => {
    // setUserDetails((prev) => ({ ...prev, category: course?.id }));
    if (userDetails?.fullName !== '' && userDetails?.phoneNumber !== '' && userDetails?.msg !== '') {
      postCTA(userDetails, course?.categoryDetails?.id)
      setUserDetails({
        fullName: '',
        phoneNumber: '',
        msg: '',
      })
    }
    else {
      toast.error('Fill Details')
    }
  }
  // console.log('USER_DETAILS', userDetails)

  return (
    <>
      <Toaster />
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
                  <input placeholder="Enter Full Name Here*" value={userDetails?.fullName} name="fullName" onChange={(e) => handleChange(e)} />
                  <input placeholder="Enter Your Mobile No.*" type='number' value={userDetails?.phoneNumber} name="phoneNumber" onChange={(e) => handleChange(e)} />
                  {/* <input placeholder="Select Courses" /> */}

                  {/* <select id="selectBox" className="custom_select">
                    <option value="">Select Courses</option>
                    <option value="option1">Option 1</option>
                    <option value="option2">Option 2</option>
                    <option value="option3">Option 3</option>
                  </select> */}
                  <div className="custom-arrow"></div>

                  <input
                    placeholder="Tell Us what you Need..."
                    name="msg"
                    className="input_description"
                    value={userDetails?.msg}
                    onChange={(e) => handleChange(e)}
                  />
                </div>
                <p className="try_free_classes" onClick={() => sendCTA()}>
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
