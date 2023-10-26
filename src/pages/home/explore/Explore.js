import React from "react";
import "./Explore.css";
import "slick-carousel/slick/slick.css";
// import Slider from "react-slick";
import common from "../../../assets/common.png";
import banking from "../../../assets/bank.png";
import defence from "../../../assets/defence.png";
import railway from "../../../assets/railway.png";
import teaching from "../../../assets/teaching.png";

const Explore = () => {
  // var settings = {
  //   dots: true,
  //   infinite: false,
  //   speed: 500,
  //   slidesToShow: 4,
  //   slidesToScroll: 4,
  //   initialSlide: 0,
  //   variableWidth: true,

  //   responsive: [
  //     {
  //       breakpoint: 1024,
  //       settings: {
  //         slidesToShow: 3,
  //         slidesToScroll: 3,
  //         infinite: true,
  //         dots: true,
  //       },
  //     },
  //     {
  //       breakpoint: 600,
  //       settings: {
  //         slidesToShow: 2,
  //         slidesToScroll: 2,
  //         initialSlide: 2,
  //       },
  //     },
  //     {
  //       breakpoint: 480,
  //       settings: {
  //         slidesToShow: 1,
  //         slidesToScroll: 1,
  //       },
  //     },
  //   ],
  // };

  const explore_courses = [
    {
      title: "SSC",
      img: common,
      alt: "SSC",
    },
    {
      title: "Railway",
      img: railway,
      alt: "railway",
    },
    {
      title: "CGL",
      img: common,
      alt: "CGL",
    },
    {
      title: "Banking",
      img: banking,
      alt: "banking",
    },
    {
      title: "Defence",
      img: defence,
      alt: "defence",
    },

    {
      title: "Teching Exam",
      img: teaching,
      alt: "teaching",
    },
  ];
  return (
    <>
      <div className="explore_wrapper">
        <p>
          Explore <span style={{ color: "#9603f2" }}>Learning</span>
        </p>
        <div className="explore_courses_container">
          {explore_courses.map((item, index) => (
            <div className="explore_box" key={index}>
              <img src={item.img} alt="common" />
              <p>{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Explore;
