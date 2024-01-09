import React, { useContext, useEffect } from "react";
import "./Quizzes.css";
import Wrapper from "../../../../components/Wrapper/Wrapper";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { GrDocumentText } from "react-icons/gr";
import { IoMdTime } from "react-icons/io";
import { IoLanguageOutline } from "react-icons/io5";
import { NavLink } from "react-router-dom";
import { CoursesData } from "../../../../context/courses/Courses";

const Quizzes = ({ batchId }) => {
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
  const { getQuizByBatch, quizDetails } = useContext(CoursesData)
  useEffect(() => {
    getQuizByBatch(batchId)
  }, [])
  // console.log("QUIZ DETAILS", quizDetails)

  return (
    <>
      <div className="quiz_wrapper">
        <Wrapper>
          <h1 className="quiz_title">All Quizzes</h1>
          <div className="quiz_container">
            {/* {quizzes?.is_attempted?.map((item, index) => (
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
            ))} */}
            {quizzes?.not_attempted?.length > 0 ? quizzes?.not_attempted?.map((item, index) => (
              <div className="quiz_box" key={index}>
                <div className="quiz_left">
                  <div className="left_upper">
                    <p className="live_quiz"> • LIVE TEST</p>
                    {/* <p>{item.tag}</p> */}
                    <p>UPSC Civ…</p>
                    <p>+ 16 More</p>
                  </div>
                  <div className="left_mid">
                    <h2>{item?.quiz_title}</h2>
                    <div className="mid_detail">
                      <p>
                        <FaRegCircleQuestion />
                        <span>{item?.no_ques}</span>
                      </p>
                      <p>
                        <GrDocumentText />
                        <span>{item?.eachQueMarks * item?.no_ques}</span>
                      </p>
                      <p>
                        <IoMdTime />
                        <span>{item?.duration}</span>
                      </p>
                    </div>
                  </div>
                  <div className="left_lower">
                    <p>
                      Syllabus <IoLanguageOutline />
                      <span>English</span>
                    </p>
                    <p>{item?.quiz_created_at}</p>
                  </div>
                </div>
                <NavLink to="/quiz-description">
                  <div className="quiz_right">
                    <button>Start Now</button>
                  </div>
                </NavLink>
              </div>
            )) : 'No Quizzes Found'}
          </div>

          {quizzes?.is_attempted?.length > 0 && <div>
            <h2 className="quiz_title" style={{ marginTop: "2rem" }}>
              Attempted Quiz
            </h2>
            <div className="quiz_container">
              {quizzes?.is_attempted?.map((item, index) => (
                <div className="quiz_box" key={index}>
                  <div className="quiz_left">
                    <div className="left_upper">
                      <p className="live_quiz"> • LIVE TEST</p>
                      {/* <p>{item.tag}</p> */}
                      <p>UPSC Civ…</p>
                      <p>+ 16 More</p>
                    </div>
                    <div className="left_mid">
                      <h2>{item?.quiz_title}</h2>
                      <div className="mid_detail">
                        <p>
                          <FaRegCircleQuestion />
                          <span>{item?.no_ques}</span>
                        </p>
                        <p>
                          <GrDocumentText />
                          <span>{item?.eachQueMarks * item?.no_ques}</span>
                        </p>
                        <p>
                          <IoMdTime />
                          <span>{item.quiz_duration}</span>
                        </p>
                      </div>
                    </div>
                    <div className="left_lower">
                      <p>
                        Syllabus <IoLanguageOutline />
                        {/* <span>{item.syllabus}</span> */}
                        <span>English</span>
                      </p>
                      <p>{item?.quiz_created_at}</p>
                    </div>
                  </div>

                  <div className="quiz_right">
                    <button>Result</button>
                  </div>
                </div>
              ))}
            </div>
          </div>}
        </Wrapper>
      </div>
    </>
  );
};

export default Quizzes;
