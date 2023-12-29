import React from "react";
import "./ExamsBox.css";
import Wrapper from "../Wrapper/Wrapper";
import examboximg1 from "../../assets/exmas/article1.png";
import examboximg2 from "../../assets/exmas/article2.png";

const ExamsBox = () => {
  const examBoxData = [
    {
      img: examboximg1,
      title:
        "General English Practice Sets Exam Warrior Series (English Medium)",
    },
    {
      img: examboximg2,
      title:
        "General English Practice Sets Exam Warrior Series (English Medium)",
    },
    {
      img: examboximg1,
      title:
        "General English Practice Sets Exam Warrior Series (English Medium)",
    },
    {
      img: examboximg1,
      title:
        "General English Practice Sets Exam Warrior Series (English Medium)",
    },
    {
      img: examboximg1,
      title:
        "General English Practice Sets Exam Warrior Series (English Medium)",
    },
  ];
  return (
    <>
      <div className="exams_box_wrapper">
        <Wrapper>
          <div className="exams_box_container">
            {examBoxData.map((item, index) => (
              <div
                className="exams_box_item"
                key={index}
                onClick={() => (window.location.href = "/exam_details")}
              >
                <img src={item.img} alt="bookimg" />
                <h2>{item.title}</h2>
                <button className="exam_box_btn">Read More</button>
              </div>
            ))}
          </div>
        </Wrapper>
      </div>
    </>
  );
};

export default ExamsBox;
