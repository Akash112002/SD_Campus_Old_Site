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
import { duration } from "moment";
import QuizDetailPopup from "../../../../../components/QuizDetailsPopup/QuizDetailPopup";

const QuizPage = () => {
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

  const navigate = useNavigate();

  const deadline = "June, 6, 2024";

  //location state(duration)
  const location = useLocation();

  const [open, Isopen] = useState(false);

  const showpopup = () => {
    Isopen(!open);
  };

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

  //sorting array
  const sortByNumericKey = (array) => {
    return array.sort((a, b) => {
      // Extract keys from the objects (assuming each object has only one key)
      const keyA = Object.keys(a)[0];
      const keyB = Object.keys(b)[0];

      // Convert keys to numbers and compare them
      return Number(keyA) - Number(keyB);
    });
  };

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
    const sortedArray = sortByNumericKey(helper2);

    setAnsRes(sortedArray);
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

  const convertMinutesToTime = (totalMinutes) => {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return { hours, minutes, seconds: 0 };
  };

  const [time, setTime] = useState(() =>
    convertMinutesToTime(location?.state?.duration)
  );

  useEffect(() => {
    const countdown = setInterval(() => {
      setTime((prevTime) => {
        const totalSeconds =
          prevTime.hours * 3600 + prevTime.minutes * 60 + prevTime.seconds;
        if (totalSeconds <= 0) {
          clearInterval(countdown);
          return { hours: 0, minutes: 0, seconds: 0 };
        }
        const nextTotalSeconds = totalSeconds - 1;
        return {
          hours: Math.floor(nextTotalSeconds / 3600),
          minutes: Math.floor((nextTotalSeconds % 3600) / 60),
          seconds: nextTotalSeconds % 60,
        };
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, []);

  //automatically-submit
  useEffect(() => {
    if (time?.seconds == 0 && time?.minutes == 0 && time?.hours == 0) {
      attemptQuiz({ quizId: quizId, timeLeft: 0, ans_res: ans_res });
    }
  }, [time]);

  //clear option
  const handleClearOption = () => {
    settingAnswer("");
  };

  //preventing full screen off
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        // onEscape();
        event.preventDefault();
        console.log("I ll Not do anything");
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    // Cleanup event listener on component unmount
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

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
                <TfiMenuAlt
                  className="quiz-page-icon"
                  onClick={showpopup}
                  style={{ cursor: "pointer" }}
                />{" "}
                {open && (
                  <QuizDetailPopup
                    setCurrentQuestion={setCurrentQuestion}
                    currentQuestion={setCurrentQuestion}
                    ans_res={ans_res}
                    showpopup={showpopup}
                  />
                )}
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
                  {`${time.hours.toString().padStart(2, "0")}:${time.minutes
                    .toString()
                    .padStart(2, "0")}:${time.seconds
                    .toString()
                    .padStart(2, "0")}`}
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
                  <img src={quizLeft} alt="rightrow" onClick={() => {}} />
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
                  <button onClick={() => handleClearOption()}>
                    {" "}
                    Clear Option
                  </button>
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
                  timeLeft={time?.minutes}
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
