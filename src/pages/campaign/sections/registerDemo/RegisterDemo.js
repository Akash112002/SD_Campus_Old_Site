import React, { useContext, useEffect, useState } from "react";
import "./RegisterDemo.css";
import registerDemo from "../../../../assets/campaign/demoRegister.png";
import { CoursesData } from "../../../../context/courses/Courses";
import toast, { Toaster } from "react-hot-toast";
import Cookies from "js-cookie";

const RegisterDemo = () => {
  // api function
  const { postCTA } = useContext(CoursesData);

  //utm

  //cta details
  const urlSearchString = window.location.search;

  const params = new URLSearchParams(urlSearchString);
  const [demoDetails, setDemoDetails] = useState({
    fullName: "",
    phoneNumber: "",
    msg: "",
    class: "",
    category: "6516a1a4955b5c9f71c9925d",
    utm_campaign: params.get("utm_campaign")
      ? params.get("utm_campaign")
      : "direct_search",
    utm_source: params.get("utm_source")
      ? params.get("utm_source")
      : "direct_search",
    utm_medium: params.get("utm_medium")
      ? params.get("utm_medium")
      : "sdcampuswebsite",
  });

  //posting cta
  const handleSendCTA = () => {
    const { fullName, phoneNumber } = demoDetails;

    if (
      fullName.trim() !== "" &&
      phoneNumber.trim() !== "" &&
      demoDetails?.class?.trim() !== ""
    ) {
      // console.log('DEMO Details', demoDetails)
      postCTA(demoDetails);
      setDemoDetails({
        fullName: "",
        phoneNumber: "",
        msg: "",
        class: "",
        utm_campaign: "direct",
        utm_source: "sdcampus_website",
        utm_medium: "sdcampus_website",
      });
    } else {
      toast.error("Fill all the required details");
    }
  };

  //getting input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDemoDetails((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <Toaster />
      <div className="register_demo">
        <div className="register_demo_left">
          {/* <img src={registerDemo} alt="" /> */}
          <iframe src="https://www.youtube.com/embed/rnh0961GmJM"></iframe>
          {/* <button>Download JNV Brochure</button> */}
        </div>
        <div className="register_demo_right">
          <div className="register_right_input_container">
            <h3>Register For A FREE Demo Class</h3>
            <input
              type="text"
              placeholder="Enter Full Name Here"
              value={demoDetails?.fullName}
              name="fullName"
              required
              onChange={handleChange}
            />
            <input
              type="number"
              placeholder="Enter Your Mobile No."
              value={demoDetails?.phoneNumber}
              name="phoneNumber"
              required
              onChange={handleChange}
            />
            {/* <div> */}

            <select
              name="class"
              id="class"
              className="select-input"
              value={demoDetails?.class}
              required
              onChange={handleChange}
            >
              <option value="" disabled selected style={{ cursor: "pointer" }}>
                Select Your Class
              </option>
              <option value="4" defaultValue="4">
                4
              </option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
            </select>
            {/* <input type="text" placeholder="Class" /> */}
            {/* &nbsp; */}
            {/* <input type="text" placeholder="State" /> */}
            {/* </div> */}
            <button onClick={handleSendCTA}>Submit</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegisterDemo;
