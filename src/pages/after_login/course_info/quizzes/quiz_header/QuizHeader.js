import React from "react";
import "./QuizHeader.css";
import { FaArrowLeftLong } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import Wrapper from "../../../../../components/Wrapper/Wrapper";

const QuizHeader = ({ title, closeFullscreen, from }) => {
  return (
    <>
      <div className="quiz_header">
        <Wrapper>
          <NavLink to={-1} >
            <FaArrowLeftLong className="arrow_icon_quiz" onClick={() => {
              if (from == 'quiz') { closeFullscreen() }



            }} />
          </NavLink>
          <h2>{title}</h2>
        </Wrapper>
      </div>
    </>
  );
};

export default QuizHeader;
