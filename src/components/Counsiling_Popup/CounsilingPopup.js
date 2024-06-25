import React from "react";
import "./Counsiling_Popup.css";
import counsiling from "../../assets/counpopup.png";
import { FaArrowRightLong } from "react-icons/fa6";
import starImg from "../../assets/Star.png";
import { IoMdClose } from "react-icons/io";

const CounsilingPopup = () => {
  return (
    <>
      <div className="coun-popup_wrapper">
        <div className="coun-popup_container">
          <div className="coun-popup-left">
            <div className="coun-popup-upper">
              {" "}
              <h1>Sign up for Free to</h1>
              <h2>“Aapka Selection Humari Zimmedari”</h2>
            </div>
            <div className="coun-popup-lower">
              <input type="text" placeholder="Enter Full Name Here*" />
              <input type="number" placeholder="Enter Your Mobile No.*" />
              <select>
                <option>Select Course</option>
                <option>POLICE</option>
                <option>SSC</option>
                <option>BPSC</option>
              </select>

              <input
                type="number"
                className="input_description"
                placeholder="Tell Us what you Need..."
              />

              <button>
                Try Free Classes <FaArrowRightLong />
              </button>

              <p className="tnc">
                By continuing , you agree to our 
                <span className="primary_color">
                  <u>Terms of service</u>
                </span>
                 and 
                <span className="primary_color">
                  <u>Privacy policy</u>
                </span>
              </p>
            </div>
          </div>
          <div className="coun-popup-right">
            <img src={counsiling} alt="img" />
            <IoMdClose className="coun-close-icon" />
          </div>
          <img src={starImg} alt="starImg" className="star-img" />
        </div>
      </div>
    </>
  );
};

export default CounsilingPopup;
