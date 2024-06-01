import React, { useContext, useEffect, useState } from "react";
import "./QuizPage.css";
import QuizHeader from "../quiz_header/QuizHeader";
import { TfiMenuAlt } from "react-icons/tfi";
import { MdOutlineTimer } from "react-icons/md";
import hindiIcon from "../../../../../assets/hindi.png";
import engIcon from "../../../../../assets/english.png";
import quizLeft from "../../../../../assets/quizLeft.png";
import quizLeftActive from "../../../../../assets/leftArrowActive.png";
import quizRight from "../../../../../assets/quizRight.png";
import Wrapper from "../../../../../components/Wrapper/Wrapper";
import SubmitPopup from "./submit_popup/SubmitPopup";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { CoursesData } from "../../../../../context/courses/Courses";

const QuizPage = () => {
  //fetching quiz id from url
  const { quizId } = useParams();


  const navigate = useNavigate()

  const deadline = "June, 6, 2024";

  //location state(duration)
  const location = useLocation()

  //api-context
  const { getQuestionsByQuizId, particularQuizQuestions, attemptQuiz } =
    useContext(CoursesData);

  useEffect(() => {
    if (quizId) {
      getQuestionsByQuizId(quizId);
    }
  }, [quizId]);

  //answer-response
  const [ans_res, setAnsRes] = useState([]);

  useEffect(() => {
    if (particularQuizQuestions) {
      setAnsRes(() =>
        particularQuizQuestions?.map((i, index) => {
          return {
            [index + 1]: "",
          };
        })
      );
    }
  }, [particularQuizQuestions]);


  //cuurent question
  const [currentQuestion, setCurrentQuestion] = useState(1);

  //current language
  const [currentLanguage, setCurrentLanguage] = useState("e");

  //setting answer
  const settingAnswer = (ans) => {
    let helper = [];
    for (let j = 0; j < ans_res?.length; j++) {
      for (const [key, val] of Object.entries(ans_res[j])) {
        if (key != currentQuestion) {
          helper.push(ans_res[j]);
        }
      }
    }

    let helper2 = [...helper, { [currentQuestion]: ans }];

    setAnsRes(helper2);
  };

  const [currentValueOfQuestion, setCurrentValueOfQuestion] = useState("");

  useEffect(() => {
    for (let j = 0; j < ans_res?.length; j++) {
      for (const [key, val] of Object.entries(ans_res[j])) {
        if (key == currentQuestion) {
          setCurrentValueOfQuestion(val);
        }
      }
    }
  }, [currentQuestion, ans_res]);

  //timer
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);



  const getTime = () => {
    const time = Date.parse(deadline) - Date.now();

    setDays(Math.floor(time / (1000 * 60 * 60 * 24)));
    setHours(Math.floor((time / (1000 * 60 * 60)) % 24));
    setMinutes(Math.floor((time / 1000 / 60) % 60));
    setSeconds(Math.floor((time / 1000) % 60));
  };

  useEffect(() => {
    const interval = setInterval(() => getTime(deadline), 1000);

    return () => clearInterval(interval);
  }, []);



  //clear option
  const handleClearOption = () => {

    settingAnswer("")
  }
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
                <TfiMenuAlt className="quiz-page-icon" />{" "}
                <p>{particularQuizQuestions?.length} Questions :</p>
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
                <MdOutlineTimer className="quiz-page-icon" />
                <p>
                  {-days}d : {-hours}h : {-minutes}m : {-seconds}s
                </p>
              </div>
              <div
                style={{ cursor: "pointer" }}
                onClick={() => {
                  if (currentLanguage == "e") {
                    setCurrentLanguage("h");
                  } else {
                    setCurrentLanguage("e");
                  }
                }}
              >
                {currentLanguage == "e" ? (
                  <img src={engIcon} alt="english" />
                ) : (
                  "Hindi"
                )}
              </div>
            </div>

            <div className="quiz_page_mid">
              <div className="quiz_option_number">
                {currentQuestion == 1 ? (
                  <img src={quizLeft} alt="rightrow" onClick={() => { }} />
                ) : (
                  <img
                    src={quizLeftActive}
                    alt="rightrow"
                    onClick={() => {
                      if (currentQuestion > 1) {
                        setCurrentQuestion(currentQuestion - 1);
                      }
                    }}
                  />
                )}
                {particularQuizQuestions?.map((item, index) => {
                  return (
                    <p
                      onClick={() => setCurrentQuestion(index + 1)}
                      style={{
                        background: currentQuestion == index + 1 && "#ae3cf5",
                        color: currentQuestion == index + 1 && "#fff",
                      }}
                    >
                      {index + 1}
                    </p>
                  );
                })}
                <img
                  src={quizRight}
                  alt="rightrow"
                  onClick={() => {
                    if (currentQuestion < particularQuizQuestions?.length) {
                      setCurrentQuestion(currentQuestion + 1);
                    }
                  }}
                />
              </div>

              <div className="quiz_ques_ans">
                <h3 className="quiz_question">
                  <div
                    dangerouslySetInnerHTML={{
                      __html:
                        particularQuizQuestions?.length > 0
                          ? currentLanguage == "e"
                            ? particularQuizQuestions[currentQuestion - 1]
                              ?.question_title?.e
                            : particularQuizQuestions[currentQuestion - 1]
                              ?.question_title?.h
                          : "",
                    }}
                  />
                </h3>

                <div className="quiz_options">
                  {/* {particularQuizQuestions?.length > 0 && particularQuizQuestions[currentQuestion - 1]?.map((item, index) => {
                    return (<> */}
                  <div className="tick_box">
                    <input
                      type="radio"
                      checked={currentValueOfQuestion == "A"}
                      onChange={() => {
                        settingAnswer("A");
                      }}
                      name={`answer-res-${currentQuestion - 1}`}
                      value="A"
                    />
                    <p>
                      {particularQuizQuestions?.length > 0
                        ? currentLanguage == "e"
                          ? particularQuizQuestions[currentQuestion - 1]
                            ?.option1?.e
                          : particularQuizQuestions[currentQuestion - 1]
                            ?.option1?.h
                        : ""}
                    </p>
                  </div>
                  <div className="tick_box">
                    <input
                      type="radio"
                      checked={currentValueOfQuestion == "B"}
                      onChange={() => {
                        settingAnswer("B");
                      }}
                      name={`answer-res-${currentQuestion - 1}`}
                      value="B"
                    />
                    <p>
                      {particularQuizQuestions?.length > 0
                        ? currentLanguage == "e"
                          ? particularQuizQuestions[currentQuestion - 1]
                            ?.option2?.e
                          : particularQuizQuestions[currentQuestion - 1]
                            ?.option2?.h
                        : ""}
                    </p>
                  </div>
                  <div className="tick_box">
                    <input
                      type="radio"
                      checked={currentValueOfQuestion == "C"}
                      onChange={() => {
                        settingAnswer("C");
                      }}
                      name={`answer-res-${currentQuestion - 1}`}
                      value="C"
                    />
                    <p>
                      {particularQuizQuestions?.length > 0
                        ? currentLanguage == "e"
                          ? particularQuizQuestions[currentQuestion - 1]
                            ?.option3?.e
                          : particularQuizQuestions[currentQuestion - 1]
                            ?.option3?.h
                        : ""}
                    </p>
                  </div>
                  <div className="tick_box">
                    <input
                      type="radio"
                      checked={currentValueOfQuestion == "D"}
                      name={`answer-res-${currentQuestion - 1}`}
                      onChange={() => {
                        settingAnswer("D");
                      }}
                      value="D"
                    />
                    <p>
                      {particularQuizQuestions?.length > 0
                        ? currentLanguage == "e"
                          ? particularQuizQuestions[currentQuestion - 1]
                            ?.option4?.e
                          : particularQuizQuestions[currentQuestion - 1]
                            ?.option4?.h
                        : ""}
                    </p>
                  </div>
                  {/* </>) */}
                  {/* })} */}
                </div>
                <div className="quiz_clear_option">

                  <button onClick={() => handleClearOption()}> Clear Option</button>
                </div>
              </div>
            </div>
            <p style={{ border: "1px solid gray", marginTop: "2rem" }}></p>
            <div className="quiz_page_lower">
              <div
                className="arrow_btn_div"
                style={{}}
                onClick={() => {
                  if (currentQuestion > 1) {
                    setCurrentQuestion(currentQuestion - 1);
                  }
                }}
              >
                {currentQuestion == 1 ? (
                  <img src={quizLeft} alt="quizicon" />
                ) : (
                  <img src={quizLeftActive} alt="quizicon" />
                )}

                <p>Previous</p>
              </div>
              <div>
                <SubmitPopup
                  ans_res={ans_res}
                  attemptQuiz={attemptQuiz}
                  quizId={quizId}
                  timeLeft={10}
                />
              </div>
              <div
                className="arrow_btn_div"
                onClick={() => {
                  if (currentQuestion < particularQuizQuestions?.length) {
                    setCurrentQuestion(currentQuestion + 1);
                  }
                }}
              >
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
