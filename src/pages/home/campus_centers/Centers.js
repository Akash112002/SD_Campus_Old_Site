import React, { useEffect } from "react";
import "./Centers.css";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import centerImg from "../../../assets/center.png";
import { MdArrowRightAlt } from "react-icons/md";
import { IoIosPlayCircle } from "react-icons/io";
import { NavLink } from "react-router-dom";
import { pushToDataLayer } from "../../../gtm/gtm";

const Centers = () => {



  return (
    <>
      <div className="center_container">
        <div className="center_upper">
          <h1>
            Explore SD{" "}
            <span style={{ color: "  #9603f2" }}>Campus Offline Centers</span>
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

            {/* <NavLink to="/center-details">
              <button>
                Explore <MdArrowRightAlt className="explore_center_icon" />
              </button>
            </NavLink> */}
          </div>
        </div>

        <div className="center_lower">
          <NavLink to="/center-details">
            <button>
              Explore <MdArrowRightAlt className="explore_center_icon" />
            </button>
          </NavLink>
        </div>
      </div>
    </>
  );
};

export default Centers;
