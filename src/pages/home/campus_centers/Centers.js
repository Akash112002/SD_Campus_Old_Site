import React, { useEffect } from "react";
import "./Centers.css";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import { MdArrowRightAlt } from "react-icons/md";
import { NavLink } from "react-router-dom";
import center from "../../../assets/centers/center.png";

const Centers = () => {
  return (
    <>
      <div className="center_container">
        <img alt="ceter" src={center} />
        <div className="center_upper">
          <h1>
            Explore SD <span>Campus Offline Centers</span>
          </h1>
          <div className="center_keys">
            <p>
              <TaskAltIcon style={{ color: "  #9603f2" }} />
              In-person classes & doubt solving
            </p>
            <p>
              <TaskAltIcon style={{ color: "  #9603f2" }} />
              Exclusive quiet spaces for your self-study
            </p>
            <p>
              <TaskAltIcon style={{ color: "  #9603f2" }} />
              Bonus access to online learning
            </p>
          </div>
          <NavLink to="/center-details">
            <button className="center-btn">
              Explore <MdArrowRightAlt className="explore_center_icon" />
            </button>
          </NavLink>
        </div>
      </div>
    </>
  );
};

export default Centers;
