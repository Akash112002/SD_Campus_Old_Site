import React from "react";
import "./RegisterDemo.css";
import registerDemo from "../../../assets/campaign/demoRegister.png";

const RegisterDemo = () => {
  return (
    <>
      <div className="register_demo">
        <div className="register_demo_left">
          <img src={registerDemo} alt="" />
          <button>Download JNV Brochure</button>
        </div>
        <div className="register_demo_right">
          <div className="register_right_input_container">
            <h3>Register For A FREE Demo Class</h3>
            <input type="text" placeholder="Enter Full Name Here" />
            <input type="number" placeholder="Enter Your Mobile No." />
            <div>
              <input type="text" placeholder="Class" />
              &nbsp;
              <input type="text" placeholder="State" />
            </div>
            <button>Submit</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegisterDemo;
