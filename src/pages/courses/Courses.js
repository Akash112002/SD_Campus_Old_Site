import React from "react";
import "./Courses.css";
import Wrapper from "../../components/Wrapper/Wrapper";
import courseBanner from "../../assets/coursebanner.png";
import sscicon from "../../assets/sscicon.png";
import delhipoliceicon from "../../assets/delhipoliceicon.png";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import {
  MdTrackChanges,
  MdOutlineTrackChanges,
  MdOutlineMenuBook,
  MdOutlineVerified,
} from "react-icons/md";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { FiTrendingUp } from "react-icons/fi";

const Courses = () => {
  return (
    <>
      <div className="courses_wrapper">
        <Wrapper>
          <div className="courses_left_side">
            <h1>One Destination for Complete Exam Preparation</h1>
            <div className="points">
              <p>Learn</p>
              <p>Practice</p>
              <p>Improve</p>
              <p>Succeed</p>
            </div>
            <div className="exams">
              <div className="exams_left_side">
                <img src={delhipoliceicon} alt="delhipolice" />
                <span>Delhi Police Constable</span>
                <p>Exam Date: 21 October 2023</p>
              </div>
              <div className="exams_right_side">
                <img src={sscicon} alt="ssc" />
                <span>SSC GD Constable</span>
                <p>Exam Date: 25 October 2023</p>
              </div>
            </div>
          </div>
          <div className="course_right_side">
            <img src={courseBanner} alt="banner" />
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default Courses;
