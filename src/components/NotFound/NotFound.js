import React from "react";
import "./NotFound.css";
import notfoundimg from "../../assets/notfound.png";

const NotFound = ({ title }) => {
  return (
    <>
      <div className="not_found_wrapper">
        <img src={notfoundimg} alt="notfound"></img>
        <p className="notfound_text">Ohoo, No any {title} found!</p>
        <button className="notfound_explore">Explore Now</button>
      </div>
    </>
  );
};

export default NotFound;
