import React from "react";
import "./QuizPage.css";
import QuizHeader from "../quiz_header/QuizHeader";
import { TfiMenuAlt } from "react-icons/tfi";
import { MdOutlineTimer } from "react-icons/md";
import hindiIcon from "../../../../../assets/hindi.png";
import engIcon from "../../../../../assets/english.png";
import quizLeft from "../../../../../assets/quizLeft.png";
import quizRight from "../../../../../assets/quizRight.png";
import Wrapper from "../../../../../components/Wrapper/Wrapper";
import SubmitPopup from "./submit_popup/SubmitPopup";

const QuizPage = () => {
  const numbs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
  const options = [
    { id: 0, option: "User Interfoce and User Experience" },
    { id: 1, option: "User Interfoce and User Experience" },
    { id: 2, option: "User Interfoce and User Experience" },
    { id: 3, option: "All of those" },
  ];
  return (
    <>
      <div className="quiz_page_wrapper">
        <QuizHeader />

        <Wrapper>
          <div className="quiz_page_container">
            <div className="quiz_page_upper">
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                {" "}
                <TfiMenuAlt /> <p>30 Questions :</p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "#f5e6fe",
                  padding: "10px 15px",
                  borderRadius: "20px",
                }}
              >
                <MdOutlineTimer />
                <p>1h : 15Min</p>
              </div>
              <div>
                <img src={engIcon} alt="english" />
              </div>
            </div>

            <div className="quiz_page_mid">
              <div className="quiz_option_number">
                {numbs.map((item, index) => (
                  <p>{item}</p>
                ))}
                <img src={quizRight} alt="rightrow" />
              </div>

              <div className="quiz_ques_ans">
                <h3 className="quiz_question">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s, when an unknown
                  printer took a galley of type and scrambled it to make a type
                  specimen book.
                </h3>

                <div className="quiz_options">
                  {options.map((item, index) => (
                    <div className="tick_box" key={index}>
                      <input type="radio" value={item.option} />
                      <p>{item.option}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p style={{ border: "1px solid gray", marginTop: "2rem" }}></p>
            <div className="quiz_page_lower">
              <div className="arrow_btn_div">
                <img src={quizLeft} alt="quizicon" />
                <p>Previous</p>
              </div>
              <div>
                <SubmitPopup />
              </div>
              <div className="arrow_btn_div">
                <p>Next</p>
                <img src={quizRight} alt="quizicon" />
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default QuizPage;
