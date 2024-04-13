import React from "react";
import "./USP.css";
import { FiArrowRightCircle } from "react-icons/fi";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import { IoLibraryOutline } from "react-icons/io5";
import { HiOutlineUsers } from "react-icons/hi2";
import { SlScreenSmartphone } from "react-icons/sl";
import { HiOutlineUserGroup } from "react-icons/hi2";
import circleline from "../../../assets/circleline.png";

const USP = () => {
  const usp_keys = [
    "Expert faculties & Mentor.",
    "High Quality Study Material",
    "2-way Communication Modal",
    "one to one Mentorship",
  ];

  return (
    <>
      <div className="usp_wrapper">
        <div className="usp_left_side">
          <h2>
            SD Campus{" "}
            <span style={{ color: "var(--secondaryColor)" }}>USP</span>
          </h2>
          <div className="usp-keys-container">
            {usp_keys.map((item, index) => (
              <div className="usp_keys">
                <FiArrowRightCircle />
                <p key={index}>{item}</p>
              </div>
            ))}
          </div>
          <button>
            LEARN MORE <MdOutlineArrowRightAlt className="usp_icon" />
          </button>
        </div>
        <div className="usp_right_side">
          <img src={circleline} alt="circlepng" className="circle_line" />
          <div className="circle_container">
            <h2>100%</h2>
            <p>Focus on Student overall growth</p>
          </div>

          <div className="usp_right_keys">
            {" "}
            <p className="expertmentor">
              <HiOutlineUsers className="usp_right_icon" />
              Expert faculties & Mentor.
            </p>
            <p className="study_material">
              <IoLibraryOutline className="usp_right_icon" />
              High Quality Study Material
            </p>
            <p className="twoway">
              <SlScreenSmartphone className="usp_right_icon" />
              2-way Communication Modal
            </p>
            <p className="onetoone">
              <HiOutlineUserGroup className="usp_right_icon" />
              One to one Mentorship
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default USP;
