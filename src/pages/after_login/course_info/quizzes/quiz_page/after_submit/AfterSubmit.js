import React from "react";
import "./AfterSubmit.css";
import QuizHeader from "../../quiz_header/QuizHeader";
import Wrapper from "../../../../../../components/Wrapper/Wrapper";
import hourglass from "../../../../../../assets/hourglass.png";

const AfterSubmit = () => {
  return (
    <>
      <div className="aftersubmit_wrapper">
        <QuizHeader />

        <Wrapper>
          <div className="aftersubmit_container">
            <div className="submit_box_mid">
              <div>
                <p className="number_circle total">20</p>
                <p className="total_text">Total</p>
              </div>
              <div>
                {" "}
                <p className="number_circle attempt">10</p>
                <p className="attempt_text">Attempted</p>
              </div>
              <div>
                {" "}
                <p className="number_circle skip">5</p>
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
