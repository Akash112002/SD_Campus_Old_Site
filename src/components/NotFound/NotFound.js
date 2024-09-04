import React from "react";
import "./NotFound.css";
import notfoundimg from "../../assets/notfound.png";
import { NavLink } from "react-router-dom";

const style1 = {
  color: "var(--campSecondary)",
  borderColor: "var(--campSecondary)",
};
const style2 = {
  color: "var(--secondaryColor)",
  borderColor: "var(--secondaryColor)",
};

const NotFound = ({ title, from }) => {
  console.log(from);
  return (
    <>
      <div className="not_found_wrapper">
        <img src={notfoundimg} alt="notfound"></img>
        <p className="notfound_text">No {title} Found!</p>
        <NavLink to="/">
          <button
            // className="notfound_explore"
            style={from == "campaign2" ? style1 : style2}
          >
            Explore Now
          </button>
        </NavLink>
      </div>
    </>
  );
};

export default NotFound;
