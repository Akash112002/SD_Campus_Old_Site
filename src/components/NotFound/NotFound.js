import React from "react";
import "./NotFound.css";
import notfoundimg from "../../assets/notfound.png";
import { NavLink } from "react-router-dom";

const NotFound = ({ title, from }) => {
  return (
    <>
      <div className="not_found_wrapper">
        <img src={notfoundimg} alt="notfound"></img>
        <p className="notfound_text">No {title} Found!</p>
        <NavLink to="/">
          <button
            className="notfound_explore"
            style={{
              color:
                from == "campaign2"
                  ? "var(--campSecondary)"
                  : "var(--secondaryColor)",
              borderColor:
                from == "campaign2"
                  ? "var(--campSecondary)"
                  : "var(--secondaryColor)",
            }}
          >
            Explore Now
          </button>
        </NavLink>
      </div>
    </>
  );
};

export default NotFound;
