import React from "react";
import "./LectureVideos.css";
import ytposter from "../../assets/YT/poster.png";
import playbtn from "../../assets/YT/playbtn.png";
import { NavLink } from "react-router-dom";
import { IoCalendarOutline } from "react-icons/io5";
import { GoClock } from "react-icons/go";
import CryptoJS from 'crypto-js';

const LectureVideos = ({ lecturesOfBatch, batchSlug }) => {
  function formatDateTime(inputDateTimeString) {
    var date = new Date(inputDateTimeString);
    // console.log("Dat", date)
    var options = {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: 'numeric',
      hour12: true
    };
    var formattedDate = date.toLocaleString('en-US', options);
    return formattedDate;
  }

  return (
    <>
      <div className="top_educators_yt" data-aos="fade-right">
        <div className="top_educators_yt_container">
          {lecturesOfBatch?.map((item, index) => {
            //  const hash = SHA256(String(item.id));
            let secretKey = "SDCAMPUS"
            let hashKey = CryptoJS.AES.encrypt(String(item?._id), secretKey).toString()
            //  only alphanumeric key 
            const hasKeyText = CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(hashKey));
            return (

              <NavLink key={index} to={`/live-lecture/${batchSlug}/${hasKeyText}`}>
                <div className="yt_box" key={index}>
                  {/* <img src={ytposter} alt="ytPoster" /> */}
                  <img src={playbtn} alt="playbtn" className="play_btn_lecture" />
                  <div className="yt_description">
                    <h1 style={{ color: "#000" }}>{item.lectureTitle}</h1>

                    <div className="descrip_mid">
                      <div className="left_descrip">
                        {/* <IoCalendarOutline />{" "}
                        <span>
                          {" "}
                          Start on{" "}
                          <span style={{ color: "#000" }}>{item.starting_date}</span>
                        </span> */}
                        <span>
                          {" "}
                          By : {" "}
                          <span className="primary_color">{item?.teacher?.name !== "" ? item?.teacher?.name : "To Be Assigned"}</span>
                        </span>
                      </div>
                      <div className="right_descrip">
                        <span style={{ display: item?.duration === 0 ? 'none' : 'block' }}>
                          <GoClock /> {item?.duration} min.
                        </span>

                      </div>
                    </div>
                    {/* 
                    <p>
                      By: <span className="primary_color">{item?.teacher?.name !== "" ? item?.teacher?.name : "To Be Assigned"}</span>
                    </p> */}
                  </div>

                </div>
              </NavLink>
            )
          })}
        </div>
      </div>
    </>
  );
};

export default LectureVideos;
