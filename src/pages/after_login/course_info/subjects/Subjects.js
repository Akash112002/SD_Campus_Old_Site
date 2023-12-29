import React from "react";
import "./Subjects.css";
import maths from "../../../../assets/subjects/math.png";
import science from "../../../../assets/subjects/science.png";
import hindi from "../../../../assets/subjects/hindi.png";
import { NavLink } from "react-router-dom";

const Subjects = () => {
  const subjects = [
    {
      img: maths,
      title: "Mathmatics",
      chapters: "16 Chapters",
    },
    {
      img: science,
      title: "Mathmatics",
      chapters: "16 Chapters",
    },
    {
      img: hindi,
      title: "Mathmatics",
      chapters: "16 Chapters",
    },
    {
      img: maths,
      title: "Mathmatics",
      chapters: "16 Chapters",
    },
    {
      img: science,
      title: "Mathmatics",
      chapters: "16 Chapters",
    },
    {
      img: hindi,
      title: "Mathmatics",
      chapters: "16 Chapters",
    },
    {
      img: science,
      title: "Mathmatics",
      chapters: "16 Chapters",
    },
    {
      img: hindi,
      title: "Mathmatics",
      chapters: "16 Chapters",
    },
    {
      img: maths,
      title: "Mathmatics",
      chapters: "16 Chapters",
    },
    {
      img: science,
      title: "Mathmatics",
      chapters: "16 Chapters",
    },
    {
      img: hindi,
      title: "Mathmatics",
      chapters: "16 Chapters",
    },
  ];

  return (
    <>
      <div className="subject_wrapper">
        <h2>Select your subjects & Start learning </h2>
        <p
          style={{
            border: "1px solid #efefef",
            marginTop: "1rem",
            marginBottom: "1rem",
          }}
        ></p>

        <div className="subject_container">
          {subjects.map((item, index) => (
            <NavLink to="/subject-details">
              <div className="subject_box" key={index}>
                <img src={item.img} alt="" />
                <div className="sub_descrip">
                  <p className="sub_name">{item.title}</p>
                  <p className="chapters">{item.chapters}</p>
                </div>
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
};

export default Subjects;
