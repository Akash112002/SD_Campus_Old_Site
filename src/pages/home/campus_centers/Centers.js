import React from "react";
import "./Centers.css";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import centerImg from "../../../assets/center.png";
import locationIcon from "../../../assets/centerLocation.png";
import { NavLink } from "react-router-dom";

const Centers = () => {
  const centerLocation = [
    {
      city: "Delhi",
      address: "Yamuna Nagar",
      img: locationIcon,
    },
    {
      city: "Delhi",
      address: "Yamuna Nagar",
      img: locationIcon,
    },
    {
      city: "Delhi",
      address: "Yamuna Nagar",
      img: locationIcon,
    },
    {
      city: "Delhi",
      address: "Yamuna Nagar",
      img: locationIcon,
    },
    {
      city: "Delhi",
      address: "Yamuna Nagar",
      img: locationIcon,
    },
  ];

  return (
    <>
      <div className="center_container">
        <div className="center_upper">
          <h1>Explore SD Campus Centers</h1>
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
        </div>
        <div className="center_mid">
          <img src={centerImg} alt="centerImg" />{" "}
          <p>Our Centres are now open across India</p>
        </div>
        <div className="center_lower">
          {centerLocation.map((item, index) => (
            <>
              <div className="location_box" key={index}>
                <div className="locaion_box_left">
                  <img src={locationIcon} alt="location" />
                </div>
                <div className="location_box_right">
                  <p>{item.city}</p>
                  <p className="center_address">{item.address}</p>
                </div>
              </div>
            </>
          ))}
          <NavLink to="/center-details">
            <button className="know_more_btn">Know More</button>
          </NavLink>
        </div>
      </div>
    </>
  );
};

export default Centers;
