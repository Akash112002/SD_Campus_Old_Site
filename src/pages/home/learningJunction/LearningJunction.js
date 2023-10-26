import React from "react";
import "./LearningJunction.css";
import poster1 from "../../../assets/poster1.png";

const LearningJunction = () => {
  const junction_details = [
    {
      title: "Up Police",
      img: poster1,
      description:
        "Lorem Ipsum is simply dummy  text of the printing and types etting industry.",
      button: "Read More ➜",
    },
    {
      title: "Railway",
      img: poster1,
      description:
        "Lorem Ipsum is simply dummy text of the printing and types etting industry.",
      button: "Read More ➜",
    },
    {
      title: "Up Police",
      img: poster1,
      description:
        "Lorem Ipsum is simply dummy  text of the printing and types etting industry.",
      button: "Read More ➜",
    },
    {
      title: "Railway",
      img: poster1,
      description:
        "Lorem Ipsum is simply dummy text of the printing and types etting industry.",
      button: "Read More ➜",
    },
    {
      title: "Railway",
      img: poster1,
      description:
        "Lorem Ipsum is simply dummy text of the printing and types etting industry.",
      button: "Read More ➜",
    },
  ];
  return (
    <>
      <div className="junction_wrapper">
        <div className="heading">
          <h1>
            The Learning <span className="primary_color">Junction</span>
          </h1>
          <p>
            A student's go-to blog for the latest stories, discoveries, fun
            activities, exam tips, and more.
          </p>
        </div>
        <div className="learning_junction_container">
          {junction_details.map((item, index) => (
            <div className="junction_box" key={index}>
              <img src={poster1} alt="" />
              <h1>{item.title}</h1>
              <p>{item.description}</p>
              <button className="read_more_btn">{item.button}</button>
            </div>
          ))}
        </div>
        <button className="explore_more_btn">Explore More</button>
      </div>
    </>
  );
};

export default LearningJunction;
