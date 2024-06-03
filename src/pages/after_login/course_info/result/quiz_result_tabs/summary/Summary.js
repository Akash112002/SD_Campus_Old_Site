import React from "react";
import "./Summary.css";
import { PieChart } from "@mui/x-charts/PieChart";
import { useDrawingArea } from "@mui/x-charts/hooks";
import { styled } from "@mui/material/styles";
import performance from "../../../../../../assets/performance.png";
import pencil from "../../../../../../assets/pencil.png";
import notepad from "../../../../../../assets/notepad.png";
import correct from "../../../../../../assets/correct.png";
import { FaAngleDown } from "react-icons/fa6";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const data = [{ value: 5 }, { value: 10 }, { value: 15 }];

const size = {
  width: 400,
  height: 200,
};

const StyledText = styled("text")(({ theme }) => ({
  fill: theme.palette.text.primary,
  textAnchor: "middle",
  dominantBaseline: "central",
  fontSize: 20,
}));

function PieCenterLabel({ children }) {
  const { width, height, left, top } = useDrawingArea();
  return (
    <StyledText x={left + width / 2} y={top + height / 2}>
      {children}
    </StyledText>
  );
}

const Summary = () => {
  const percentage = 66;

  return (
    <>
      <div className="summary_container">
        <div className="summary_upper">
          <div className="summary_upper_left">
            <div className="quiz_performance">
              <h2>
                <img src={performance} alt="img" />
                Quiz Performance
              </h2>
              <p style={{ border: "1px solid #dfdfdf" }}></p>
              <div className="pie_chart">
                {" "}
                <div>
                  <div style={{ width: 150, height: 150 }}>
                    {" "}
                    <CircularProgressbar
                      value={percentage}
                      text={`${percentage}%`}
                    />
                  </div>{" "}
                  <h3>akash</h3>
                </div>
                <div>
                  {" "}
                  <CircularProgressbar value={14} text={`14 %`} maxValue={50} />
                  <h3>akash</h3>
                </div>
                <div>
                  {" "}
                  <CircularProgressbar
                    value={percentage}
                    text={`${percentage}%`}
                  />
                  <h3>akash</h3>
                </div>
              </div>
            </div>
          </div>
          <div className="summary_upper_right">
            <div className="quiz_performance2">
              <div className="pie_chart2">
                {" "}
                <PieChart series={[{ data, innerRadius: 80 }]} {...size}>
                  <PieCenterLabel>Correctness</PieCenterLabel>
                </PieChart>
              </div>

              <p style={{ border: "1px solid #dfdfdf" }}></p>

              <div className="result_details">
                <div>
                  <p className="result_total quiz-detail-box">20</p>
                  <p>Total</p>
                </div>
                <div>
                  <p className="result_attempt quiz-detail-box">5</p>
                  <p>Attempted</p>
                </div>
                <div>
                  <p className="result_correct quiz-detail-box">6</p>
                  <p>Correct</p>
                </div>
                <div>
                  <p className="result_incorrect quiz-detail-box">10</p>
                  <p>Incorrect</p>
                </div>
                <div>
                  <p className="result_skipped quiz-detail-box">7</p>
                  <p>Skipped</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="summary_lower">
          <h1>All question See the details</h1>
          <p style={{ border: "1px solid #dfdfdf" }}></p>
          <div className="summary_ques">
            {" "}
            <div className="summary_ques_box">
              <div className="ques_upper">
                1. Lorem Ipsum is simply dummy text of the printing and
                typesetting industry. Lorem Ipsum has been the industry's
                standard dummy text ever since the 1500s, when an unknown
                printer took a galley of type and scrambled it to make a type
                specimen book.
              </div>
              <div className="ques_mid">
                <div>
                  <input type="radio" />
                  User Interfoce and User Experience
                </div>
                <div>
                  {" "}
                  <input type="radio" />
                  User Interfoce and User Experience
                </div>
                <div>
                  {" "}
                  <input type="radio" />
                  User Interfoce and User Experience
                </div>
                <div>
                  {" "}
                  <input type="radio" />
                  User Interfoce and User Experience
                </div>
              </div>
              <p style={{ border: "1px solid #dfdfdf" }}></p>
              <div className="ques_lower">
                <div>
                  <img src={pencil} alt="" />
                  Your Answer : B
                </div>
                <div>
                  {" "}
                  <img src={correct} alt="" />
                  Correct Answer : B
                </div>
                <div>
                  {" "}
                  <img src={notepad} alt="" />
                  <span>
                    Explanation <FaAngleDown />
                  </span>
                </div>
              </div>
            </div>
            <div className="summary_ques_box">
              <div className="ques_upper">
                1. Lorem Ipsum is simply dummy text of the printing and
                typesetting industry. Lorem Ipsum has been the industry's
                standard dummy text ever since the 1500s, when an unknown
                printer took a galley of type and scrambled it to make a type
                specimen book.
              </div>
              <div className="ques_mid">
                <div>
                  <input type="radio" />
                  User Interfoce and User Experience
                </div>
                <div>
                  {" "}
                  <input type="radio" />
                  User Interfoce and User Experience
                </div>
                <div>
                  {" "}
                  <input type="radio" />
                  User Interfoce and User Experience
                </div>
                <div>
                  {" "}
                  <input type="radio" />
                  User Interfoce and User Experience
                </div>
              </div>
              <p style={{ border: "1px solid #dfdfdf" }}></p>
              <div className="ques_lower">
                <div>
                  <img src={pencil} alt="" />
                  Your Answer : B
                </div>
                <div>
                  {" "}
                  <img src={correct} alt="" />
                  Correct Answer : B
                </div>
                <div>
                  {" "}
                  <img src={notepad} alt="" />
                  <span>
                    Explanation <FaAngleDown />
                  </span>
                </div>
              </div>
            </div>
            <div className="summary_ques_box">
              <div className="ques_upper">
                1. Lorem Ipsum is simply dummy text of the printing and
                typesetting industry. Lorem Ipsum has been the industry's
                standard dummy text ever since the 1500s, when an unknown
                printer took a galley of type and scrambled it to make a type
                specimen book.
              </div>
              <div className="ques_mid">
                <div>
                  <input type="radio" />
                  User Interfoce and User Experience
                </div>
                <div>
                  {" "}
                  <input type="radio" />
                  User Interfoce and User Experience
                </div>
                <div>
                  {" "}
                  <input type="radio" />
                  User Interfoce and User Experience
                </div>
                <div>
                  {" "}
                  <input type="radio" />
                  User Interfoce and User Experience
                </div>
              </div>
              <p style={{ border: "1px solid #dfdfdf" }}></p>
              <div className="ques_lower">
                <div>
                  <img src={pencil} alt="" />
                  Your Answer : B
                </div>
                <div>
                  {" "}
                  <img src={correct} alt="" />
                  Correct Answer : B
                </div>
                <div>
                  {" "}
                  <img src={notepad} alt="" />
                  <span>
                    Explanation <FaAngleDown />
                  </span>
                </div>
              </div>
            </div>
            <div style={{ margin: "0 auto" }}>
              {" "}
              <Stack spacing={2}>
                <Pagination count={10} color="secondary" />
              </Stack>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Summary;
