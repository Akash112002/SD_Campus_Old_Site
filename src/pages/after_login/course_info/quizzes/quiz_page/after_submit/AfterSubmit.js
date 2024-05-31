import React, { useContext } from "react";
import "./AfterSubmit.css";
import QuizHeader from "../../quiz_header/QuizHeader";
import Wrapper from "../../../../../../components/Wrapper/Wrapper";
import hourglass from "../../../../../../assets/hourglass.png";
import { useLocation } from "react-router-dom";
import { CoursesData } from "../../../../../../context/courses/Courses";

const AfterSubmit = () => {

  const location = useLocation()
  console.log('Location', location)
  const { getQuizResult, quizResult } = useContext(CoursesData)
  return (
    <>
      <div className="aftersubmit_wrapper">
        <QuizHeader />

        <Wrapper>
          <div className="aftersubmit_container">
            <div className="submit_box_mid">
              <div>
                <p className="number_circle total">{location?.state?.total?.length}</p>
                <p className="total_text">Total</p>
              </div>
              <div>
                {" "}
                <p className="number_circle attempt">{location?.state?.attempted}</p>
                <p className="attempt_text">Attempted</p>
              </div>
              <div>
                {" "}
                <p className="number_circle skip">{location?.state?.total?.length - location?.state?.attempted}</p>
                <p className="skip_text">Skipped</p>
              </div>
            </div>

            <div className="aftersubmit_lower">
              <img src={hourglass} alt="" />
              <p>Waiting for the result....</p>
              <p>Your result yet to publish.</p>
            </div>
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default AfterSubmit;
