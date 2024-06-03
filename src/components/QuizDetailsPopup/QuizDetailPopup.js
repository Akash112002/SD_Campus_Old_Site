import React from "react";
import "./QuizDetailPopup.css";
import { IoClose } from "react-icons/io5";

const QuizDetailPopup = ({ showpopup }) => {
  const ques_nums = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
    22, 23, 24, 25, 26, 27, 28, 29, 30,
  ];
  return (
    <>
      <div className="popup-overlay">
        <div className="popup-content">
          <div className="popup-content-header">
            <IoClose
              onClick={showpopup}
              style={{ cursor: "pointer" }}
              className="quizicon"
            />
          </div>

          <p style={{ border: "1px solid #dfdfdf" }}></p>

          <div className="popup-content-lower">
            <div className="popup-upper">
              <div className="attempted">
                <span>0</span>
                <p>Attemped</p>
              </div>
              <div className="marked">
                <span>0</span> <p>Marked</p>
              </div>
              <div className="not-attempted">
                <span>0</span> <p>Not Attempted</p>
              </div>
              <div className="not-visited">
                <span>0</span> <p>Not Visited</p>
              </div>
              <div className="mark-answered">
                <span>0</span> <p>Marked & Answered</p>
              </div>
            </div>
            <div className="popup-lower">
              <div className="popup-lower_options">
                <p>General Awareness</p>
                <p>Reasoning Ability</p>
                <p>IT</p>
              </div>
              <div className="popup-lower-ques">
                {ques_nums.map((item) => (
                  <p className="ques_nums">{item}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QuizDetailPopup;
