import React from "react";
import "./BeforePurchaseClass.css";
import maths from "../../../../assets/subjects/math.png";
import science from "../../../../assets/subjects/science.png";
import hindi from "../../../../assets/subjects/hindi.png";
import { IoArrowBack } from "react-icons/io5";

const BeforePurchaseClass = ({ setShow }) => {
  const classes = [
    {
      icon: maths,
      className: "Mathmatics",
      chapters: "16",
    },
    {
      icon: science,
      className: "Chemistry",
      chapters: "12",
    },
    {
      icon: hindi,
      className: "Hindi",
      chapters: "6",
    },
    {
      icon: maths,
      className: "Mathmatics",
      chapters: "16",
    },
    {
      icon: science,
      className: "Chemistry",
      chapters: "12",
    },
    {
      icon: hindi,
      className: "Hindi",
      chapters: "6",
    },
  ];

  return (
    <>
      <div className="before_class_wrapper">
        <h1>
          <IoArrowBack
            onClick={() => setShow({ classes: false, home: true })}
            className="back-arrow-btn"
          />
          All Classes{" "}
        </h1>
        <p style={{ border: "1px solid #efefef" }}></p>

        <div className="before_classes_inner">
          <h2>Select your subjects & Start learning </h2>{" "}
          <p style={{ border: "1px solid #efefef" }}></p>
          <div className="before_class_container">
            {classes.map((item, index) => (
              <div key={index} className="before_class_box">
                <img src={item.icon} alt="icon" />
                <h2>{item.className}</h2>
                <p>{item.chapters} Chapters</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default BeforePurchaseClass;
