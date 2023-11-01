import React from "react";
import "./India_TopEducators.css";
import poster from "../../../assets/exams.png";
import playicon from "../../../assets/playicon.png";

const top_educators_courses = [
  {
    poster: poster,
    playBtn: playicon,
  },
  {
    poster: poster,
    playBtn: playicon,
  },
  {
    poster: poster,
    playBtn: playicon,
  },
  {
    poster: poster,
    playBtn: playicon,
  },
  {
    poster: poster,
    playBtn: playicon,
  },
];

const India_TopEducators = () => {
  return (
    <>
      <div className="india_topeducators_wrapper">
        <h1>
          India's top <span className="primary_color">educators</span> to learn
          from
        </h1>
        <div className="india_top_educators">
          {top_educators_courses.map((item, index) => (
            <div className="india_top_educators_img" key={index}>
              <img src={item.poster} alt="poster" />
              <img src={item.playBtn} alt="playbutton" className="play_btn" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default India_TopEducators;
