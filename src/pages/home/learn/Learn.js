import React from "react";
import "./Learn.css";
import playstore from "../../../assets/playstore2.png";
import mobile from "../../../assets/mobile.png";

const Learn = () => {
  return (
    <>
      <div className="learn_wrapper">
        <div className="learn_container">
          <div className="learn_left">
            <h2>Learn from anywhere</h2>
            <p>
              We’re available on Android devices and platforms. Study from
              anywhere at your convenience.
            </p>

            <div className="learn_app">
              <p>Available For Download App</p>
              <img src={playstore} alt="playstore" />
            </div>
          </div>
          <div className="learn_right">
            <img src={mobile} alt="mobile" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Learn;
