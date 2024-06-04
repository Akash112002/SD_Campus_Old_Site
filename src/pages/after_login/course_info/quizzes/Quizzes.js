import React, { useContext, useEffect } from "react";
import "./Quizzes.css";
import Wrapper from "../../../../components/Wrapper/Wrapper";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { GrDocumentText } from "react-icons/gr";
import { IoMdTime } from "react-icons/io";
import { IoLanguageOutline } from "react-icons/io5";
import { NavLink } from "react-router-dom";
import { CoursesData } from "../../../../context/courses/Courses";
import { useNavigate } from "react-router-dom";
const Quizzes = ({ batchId }) => {
  const { getQuizByBatch, quizDetails } = useContext(CoursesData);
  useEffect(() => {
    getQuizByBatch(batchId);
  }, []);
  const navigate = useNavigate();
  if (!localStorage.getItem("isLoggedIn")) {
    navigate("/login");
  }

  // useEffect(() => {

  //   document.addEventListener('contextmenu', (e) => { });
  //   return () => {

  //     window.removeEventListener('devtools-opened', (e) => e.preventDefault());
  //     window.removeEventListener('devtools-closed', (e) => e.preventDefault());
  //   };
  // }, [batchId]);

  return (
    <>
      <div className="quiz_wrapper">
        <Wrapper>
          <h1 className="quiz_title">All Tests</h1>
          <div className="quiz_container">
            {quizDetails?.not_attempted?.length > 0
              ? quizDetails?.not_attempted?.map((item, index) => (
                  <div className="quiz_box" key={index}>
                    <div className="quiz_left_upper">
                      <div>
                        {" "}
                        <div className="left_upper_quiz">
                          <p className="live_quiz">
                            {" "}
                            <span style={{ fontSize: "1rem" }}>•</span> LIVE
                            TEST
                          </p>
                          <h4>{item?.quiz_title}</h4>
                        </div>
                        <div className="left_mid">
                          <p
                            dangerouslySetInnerHTML={{
                              __html: item?.quiz_desc,
                            }}
                          ></p>
                          <div className="mid_detail">
                            <p>
                              <span>{item?.no_ques} Questions</span>
                            </p>
                            <p>
                              <span>
                                <strong>Total Marks :</strong>{" "}
                                {item?.eachQueMarks * item?.no_ques}
                              </span>
                            </p>
                            <p>
                              <span>
                                <strong>Duration :</strong>{" "}
                                {item?.quiz_duration} Min.
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>

                      <NavLink
                        to={`/quiz-description/${item?.id}`}
                        // to="https://play.google.com/store/apps/details?id=com.sdcampus.app&hl=en_IN&gl=US"
                      >
                        <div className="quiz_right">
                          <button
                          // onClick={() => navigate(`/quiz-page/${item?._id}`)}
                          >
                            Start Test
                          </button>
                        </div>
                      </NavLink>
                    </div>

                    <div className="left_lower">
                      <p>
                        <strong>Medium :</strong>{" "}
                        {item?.language === "en"
                          ? "English"
                          : item?.language === "hi"
                          ? "Hindi"
                          : "Bilingual"}
                      </p>
                      <p>
                        <strong>StartAt :</strong> {item?.quiz_created_at}
                      </p>
                      <p>
                        <strong>Negative Marking :</strong>{" "}
                        {item?.is_negative == true ? item?.negativeMarks : "No"}
                      </p>
                    </div>
                  </div>
                ))
              : "Test Not Found"}
          </div>

          {quizDetails?.is_attempted?.length > 0 && (
            <div>
              <h2 className="quiz_title" style={{ marginTop: "2rem" }}>
                Attempted Quiz
              </h2>
              <div className="quiz_container">
                {quizDetails?.is_attempted?.map((item, index) => (
                  <div className="quiz_box" key={index}>
                    <div className="quiz_left_upper">
                      <div>
                        <div className="left_upper_quiz">
                          {/* <p className="live_quiz"> • LIVE TEST</p> */}
                          <h4>{item?.quiz_title}</h4>
                        </div>
                        <div className="left_mid">
                          <p
                            dangerouslySetInnerHTML={{
                              __html: item?.quiz_desc,
                            }}
                          ></p>
                          <div className="mid_detail">
                            <p>
                              <span>
                                <strong>{item?.no_ques} Questions</strong>
                              </span>
                            </p>
                            <p>
                              <span>
                                <strong>Total Marks :</strong>{" "}
                                {item?.eachQueMarks * item?.no_ques}
                              </span>
                            </p>
                            <p>
                              <span>
                                <strong>Duration :</strong>{" "}
                                {item?.quiz_duration} Min.
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>

                      <NavLink to={`/after-submit/${item?.id}`}>
                        <div className="quiz_right">
                          <button>View Result</button>
                        </div>
                      </NavLink>
                    </div>
                    <div className="left_lower">
                      <p>
                        <strong>Medium :</strong>{" "}
                        {item?.language === "en"
                          ? "English"
                          : item?.language === "hi"
                          ? "Hindi"
                          : "Bilingual"}
                      </p>
                      <p>
                        <strong>StartAt :</strong> {item?.quiz_created_at}
                      </p>
                      <p>
                        <strong>Negative Marking :</strong>{" "}
                        {item?.is_negative == true ? item?.negativeMarks : "No"}
                      </p>
                    </div>

                    {/* <NavLink to="https://play.google.com/store/apps/details?id=com.sdcampus.app&hl=en_IN&gl=US"> */}
                  </div>
                ))}
              </div>
            </div>
          )}
        </Wrapper>
      </div>
    </>
  );
};

export default Quizzes;
