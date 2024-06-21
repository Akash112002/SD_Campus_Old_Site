import React from "react";
import "./OnlinePrepare.css";
import arrrowIcon from "../../../assets/prepareIcon.png";
import storeIcon from "../../../assets/playstore.png";
import appImg from "../../../assets/appImg.png";
import { MdOutlinePlaylistAddCheckCircle } from "react-icons/md";

const OnlinePrepare = () => {
  const preparation_keys = [
    "Interactive live classes",
    "Mock tests and practice questions",
    "High-quality notes",
    "Doubt solving",
  ];

  return (
    <>
      <div className="online_prepare_wrapper">
        <div className="online_prepare_container">
          <div className="oline_prepare_left">
            <h1>Online preparation like never before</h1>
            <div className="online_keys">
              {preparation_keys.map((item, index) => (
                <p key={index}>
                  <MdOutlinePlaylistAddCheckCircle />
                  {item}
                </p>
              ))}
            </div>

            <img src={storeIcon} />
          </div>

          <img className="arrow-icon" src={arrrowIcon} />
          <div className="oline_prepare_right">
            <img src={appImg} />
          </div>
        </div>
      </div>
    </>
  );
};

export default OnlinePrepare;
