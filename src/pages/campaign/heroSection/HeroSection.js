import React from "react";
import "./HeroSection.css";
import heroImg from "../../../assets/campaign/herosection.png";

const HeroSection = () => {
  return (
    <>
      <div className="hero_section">
        <div className="hero_section_left">
          <h1>India's No. 1</h1>
          <p>Jawahar Navodaya Vidyalaya School Entrance Exam Coaching</p>
          <p
            style={{
              display: "inline-flex",
              width: "70%",
            }}
          >
            For Class 6th & 9th Admission
          </p>

          <button>One & Two Year Program</button>
        </div>
        <div className="hero_section_right">
          <img src={heroImg} alt="heroimg" />
        </div>
      </div>
    </>
  );
};

export default HeroSection;
