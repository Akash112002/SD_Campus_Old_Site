import React from "react";
import "./HeroSection.css";
import heroImg from "../../../../assets/campaign/herosection.png";

const HeroSection = () => {

  return (
    <>
      <div className="hero_section_two">
        <div className="hero_section_left">
          <h1>India's No. 1</h1>
          <p style={{ color: "rgba(72, 101, 129, 1)" }}>
            Jawahar Navodaya Vidyalaya School Entrance Exam Coaching
          </p>
          <p className="border_text">For Class 6th & 9th Admission</p>

          <button style={{ borderRadius: "50px" }} onClick={() => {
            window.location.href = 'https://www.sdcampus.com/school-entrance-exams';
          }}>
            One & Two Year Program
          </button>
        </div>
        <div className="hero_section_right">
          <img src={heroImg} alt="heroimg" />
        </div>
      </div>
    </>
  );
};

export default HeroSection;
