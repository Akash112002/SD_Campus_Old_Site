import React from "react";
import "./Counsiling_Popup.css";
import starImg from "../../assets/star.png";
import counsiling from "../../assets/counpopup.png";

const CounsilingPopup = () => {
  return (
    <>
      <div className="coun-popup_wrapper">
        <div className="coun-popup_container">
          <div className="coun-popup-left">
            <div>
              {" "}
              <h1>Sign up for Free to</h1>
              <h2>“Aapka Selection Humari Zimmedari”</h2>
            </div>
            <div>
              <input type="text" />
              <input type="number" />
              <select>
                <option>Select Course</option>
                <option>POLICE</option>
                <option>SSC</option>
                <option>BPSC</option>
              </select>

              <input type="number" className="input_description" />
            </div>
          </div>
          <div className="coun-popup-right"></div>
        </div>
      </div>
    </>
  );
};

export default CounsilingPopup;
