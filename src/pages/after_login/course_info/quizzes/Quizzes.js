import React from "react";
import "./Quizzes.css";
import Wrapper from "../../../../components/Wrapper/Wrapper";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { GrDocumentText } from "react-icons/gr";
import { IoMdTime } from "react-icons/io";
import { IoLanguageOutline } from "react-icons/io5";
import { NavLink } from "react-router-dom";

const Quizzes = () => {
  const quizzes = [
    {
      title: "Geography for All PSC Exams (Memory Capsule) - Mini Live Test",
      tag: "UPSC Civ…",
      no_of_ques: " 30 Questions",
      marks: " 60 Marks",
      time: " 35 Mins",
      syllabus: "English, Hindi ",
      date_of_quiz: "24 Oct, 3:30 to 26 Oct, 15:30",
    },
    {
      title: "Geography for All PSC Exams (Memory Capsule) - Mini Live Test",
      tag: "UPSC Civ…",
      no_of_ques: " 30 Questions",
      marks: " 60 Marks",
      time: " 35 Mins",
      syllabus: "English, Hindi ",
      date_of_quiz: "24 Oct, 3:30 to 26 Oct, 15:30",
    },
    {
      title: "Geography for All PSC Exams (Memory Capsule) - Mini Live Test",
      tag: "UPSC Civ…",
      no_of_ques: " 30 Questions",
      marks: " 60 Marks",
      time: " 35 Mins",
      syllabus: " Hindi ",
      date_of_quiz: "24 Oct, 3:30 to 26 Oct, 15:30",
    },
    {
      title: "Geography for All PSC Exams (Memory Capsule) - Mini Live Test",
      tag: "UPSC Civ…",
      no_of_ques: " 30 Questions",
      marks: " 60 Marks",
      time: " 35 Mins",
      syllabus: "English, Hindi ",
      date_of_quiz: "24 Oct, 3:30 to 26 Oct, 15:30",
    },
    {
      title: "Geography for All PSC Exams (Memory Capsule) - Mini Live Test",
      tag: "UPSC Civ…",
      no_of_ques: " 30 Questions",
      marks: " 60 Marks",
      time: " 35 Mins",
      syllabus: "English ",
      date_of_quiz: "24 Oct, 3:30 to 26 Oct, 15:30",
    },
  ];

  return (
    <>
      <div className="quiz_wrapper">
        <Wrapper>
          <h1 className="quiz_title">All Quizzes</h1>
          <div className="quiz_container">
            {quizzes.map((item, index) => (
              <div className="quiz_box" key={index}>
                <div className="quiz_left">
                  <div className="left_upper">
                    <p className="live_quiz"> • LIVE TEST</p>
                    <p>{item.tag}</p>
                    <p>+ 16 More</p>
                  </div>
                  <div className="left_mid">
                    <h2>{item.title}</h2>
                    <div className="mid_detail">
                      <p>
                        <FaRegCircleQuestion />
                        <span>{item.no_of_ques}</span>
                      </p>
                      <p>
                        <GrDocumentText />
                        <span>{item.marks}</span>
                      </p>
                      <p>
                        <IoMdTime />
                        <span>{item.time}</span>
                      </p>
                    </div>
                  </div>
                  <div className="left_lower">
                    <p>
                      Syllabus <IoLanguageOutline />
                      <span>{item.syllabus}</span>
                    </p>
                    <p>{item.date_of_quiz}</p>
                  </div>
                </div>
                <NavLink to="/quiz-description">
                  <div className="quiz_right">
                    <button>Start Now</button>
                  </div>
                </NavLink>
              </div>
            ))}
          </div>

          <div>
            <h2 className="quiz_title" style={{ marginTop: "2rem" }}>
              Attempted Quiz
            </h2>
            <div className="quiz_container">
              {quizzes.map((item, index) => (
                <div className="quiz_box" key={index}>
                  <div className="quiz_left">
                    <div className="left_upper">
                      <p className="live_quiz"> • LIVE TEST</p>
                      <p>{item.tag}</p>
                      <p>+ 16 More</p>
                    </div>
                    <div className="left_mid">
                      <h2>{item.title}</h2>
                      <div className="mid_detail">
                        <p>
                          <FaRegCircleQuestion />
                          <span>{item.no_of_ques}</span>
                        </p>
                        <p>
                          <GrDocumentText />
                          <span>{item.marks}</span>
                        </p>
                        <p>
                          <IoMdTime />
                          <span>{item.time}</span>
                        </p>
                      </div>
                    </div>
                    <div className="left_lower">
                      <p>
                        Syllabus <IoLanguageOutline />
                        <span>{item.syllabus}</span>
                      </p>
                      <p>{item.date_of_quiz}</p>
                    </div>
                  </div>

                  <div className="quiz_right">
                    <button>Result</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default Quizzes;
