import React from "react";
import "./FreeLearning.css";
import { MdOutlineAutoStories } from "react-icons/md";
import { MdOutlineCastForEducation } from "react-icons/md";
import { RiBookMarkLine } from "react-icons/ri";
import { MdOutlineReceiptLong } from "react-icons/md";
import { FaArrowRightLong } from "react-icons/fa6";

const FreeLearning = () => {
  return (
    <>
      <div className="free_learning_wrapper">
        <h1 data-aos="fade-up">Try Learning For Free</h1>
        <div className="free_learning_container" data-aos="fade-up">
          <div className="free_learning_box">
            <MdOutlineAutoStories className="free_learn_icon" />
            <p>Free Courses</p>
            <FaArrowRightLong className="free_learn_icon" />
          </div>
          <div className="free_learning_box">
            <MdOutlineCastForEducation className="free_learn_icon" />
            <p>Free Live Classes</p>
            <FaArrowRightLong className="free_learn_icon" />
          </div>
          <div className="free_learning_box">
            <RiBookMarkLine className="free_learn_icon" />
            <p>Reference Books</p>
            <FaArrowRightLong className="free_learn_icon" />
          </div>
          <div className="free_learning_box">
            <MdOutlineReceiptLong className="free_learn_icon" />
            <p>Free Courses</p>
            <FaArrowRightLong className="free_learn_icon" />
          </div>
        </div>
      </div>
    </>
  );
};

export default FreeLearning;
