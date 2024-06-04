import React, { useContext, useEffect } from "react";
import "./QuizDescription.css";
import Wrapper from "../../../../../components/Wrapper/Wrapper";
import banner from "../../../../../assets/quizbanner.png";
import quizIcon from "../../../../../assets/quizicon.png";
import quizTimer from "../../../../../assets/quiztimer.png";
import QuizHeader from "../quiz_header/QuizHeader";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { CoursesData } from "../../../../../context/courses/Courses";

const QuizDescription = () => {
  //fetching quiz id from url
  const { quizId } = useParams();

  //refersh confirmation
  useEffect(() => {
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      // Custom logic to handle the refresh
      // Display a confirmation message or perform necessary actions
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  //full-screen
  function openFullscreen() {
    var elem = document.getElementById("root");
    var doc = window.document;
    var elem = doc.documentElement;

    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
      /* Safari */
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      /* IE11 */
      elem.msRequestFullscreen();
    }
  }

  function closeFullscreen() {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      /* Safari */
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      /* IE11 */
      document.msExitFullscreen();
    }
  }

  useEffect(() => {
    var elem = document.getElementById("root");
    if (!document.fullscreenElement) {
      openFullscreen();
    } else {
      // console.log('Ide')
      closeFullscreen();
    }
  }, []);

  //preventing full screen off
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" || event.key === "Esc") {
        // onEscape();
        event.preventDefault();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    // Cleanup event listener on component unmount
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  //useNavigate
  const navigate = useNavigate();

  //api-context
  const { getQuizById, particularQuizDetails } = useContext(CoursesData);

  useEffect(() => {
    if (quizId) {
      getQuizById(quizId);
    }
  }, [quizId]);

  return (
    <>
      <div className="quiz_desctip_wrapper">
        <QuizHeader title={particularQuizDetails?.quiz_title} />
        <Wrapper>
          <div className="quiz_descrip_container">
            <img src={particularQuizDetails?.quiz_banner} alt="banner" />

            <div className="quiz_descrip">
              <h3 className="quiz_box_title">
                {" "}
                {particularQuizDetails?.quiz_title}
              </h3>
              <p style={{ border: "1px solid gray" }}></p>
              <div className="quiz_descrip_mid">
                {/* <p>
                  Price: 1999 (5,000)Start Date : 27 Nov 2023
                  <p> Duration : 3 Months</p> <p>Batch Details:</p>
                  <ol>
                    <li>
                      The Batch is Completely based on the syllabus of
                      Chandigarh JBT PRT 2023.
                    </li>
                    <li>
                      {" "}
                      The best faculties in India will cover the full syllabus
                      of each subject General Awareness Reasoning Ability
                      Arithmetical and Numerical Ability
                    </li>
                    <li>
                      Teaching Aptitude Information & Communication Technology
                      (ICT) Test of Punjabi Language and Comprehension Test{" "}
                    </li>
                    <li>
                      {" "}
                      of Hindi Language and Comprehension Test of English
                      Language and Comprehension Mathematics
                    </li>
                    <li> General Science Social Science.</li>
                    <li>
                      All the classes will be live only on our SD Campus App
                      In-depth explanation of all the topics.
                    </li>
                    <li>
                      {" "}
                      Classes will be held 6 days a week, each class duration
                      will be 1 hour Class notes will be uploaded on the
                    </li>
                    <li> SD Campus App in the batch in PDF Format. </li>
                    <li>
                      {" "}
                      Chapter Wise Practice Sheet Will be provided at the end of
                      the chapter Classes will start from 28 Nov 2023
                    </li>
                    <li>
                      The syllabus will be completed by 15 Feb 202$ Weekly Doubt
                      Session will be held on SD Campus Application
                    </li>
                    <li>
                      {" "}
                      Regular test will held in the SD Campus App Daily Practice
                      Problem will be provided Price: 1999 (5,000)Start Date :
                      27 Nov 2023 Duration : 3 Months Batch Details:{" "}
                    </li>
                    <li>
                      {" "}
                      The Batch is Completely based on the syllabus of
                      Chandigarh JBT PRT 2023.
                    </li>
                    <li>
                      {" "}
                      The best faculties in India will cover the full syllabus
                      of each subject General Awareness{" "}
                    </li>
                    <li>
                      Reasoning Ability Arithmetical and Numerical Ability
                      Teaching Aptitude Information & Communication Technology
                      (ICT)
                    </li>
                    <li>
                      {" "}
                      Test of Punjabi Language and Comprehension Test of Hindi
                      Language and Comprehension{" "}
                    </li>
                    <li>
                      Test of English Language and Comprehension Mathematics
                      General Science Social Science.
                    </li>
                    <li>
                      All the classes will be live only on our SD Campus App
                      In-depth explanation of all the topics.
                    </li>
                    <li>
                      {" "}
                      Classes will be held 6 days a week, each class duration
                      will be 1 hour Class notes will be uploaded on the SD
                      Campus App in the batch in PDF Format.
                    </li>
                    <li>
                      Chapter Wise Practice Sheet Will be provided at the end of
                      the chapter
                    </li>
                    <li>
                      {" "}
                      Classes will start from 28 Nov 2023 The syllabus will be
                      completed by 15 Feb 202$
                    </li>
                    <li>
                      {" "}
                      Weekly Doubt Session will be held on SD Campus Application
                      Regular
                    </li>
                    <li>
                      {" "}
                      test will held in the SD Campus App Daily Practice Problem
                      will be provided
                    </li>
                  </ol>
                </p> */}
                <div
                  dangerouslySetInnerHTML={{
                    __html: particularQuizDetails?.quiz_desc,
                  }}
                />
              </div>

              <p style={{ border: "1px solid gray" }}></p>
              <div className="quiz_lower">
                <div className="quiz_lower_left">
                  <div className="quiz_lower_left_box">
                    <img src={quizIcon} alt="quiz" />
                    <p>{particularQuizDetails?.no_ques} Questions</p>
                  </div>
                  <div className="quiz_lower_left_box">
                    {" "}
                    <img src={quizTimer} alt="quiz" />
                    <p>{particularQuizDetails?.quiz_duration} Mins</p>
                  </div>
                  <div className="quiz_lower_left_box">
                    {" "}
                    <img src={quizTimer} alt="quiz" />
                    <p>{particularQuizDetails?.negativeMarks} Negative Marks</p>
                  </div>
                </div>
                <div
                  onClick={() => {
                    navigate(`/quiz-page/${quizId}`, {
                      state: {
                        duration: particularQuizDetails?.quiz_duration,
                      },
                    });
                    // attemptQuiz({ quizId: quizId, timeLeft: timeLeft, ans_res: ans_res })
                  }}
                >
                  <div className="quiz_lower_right">
                    <button>Continue</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default QuizDescription;
