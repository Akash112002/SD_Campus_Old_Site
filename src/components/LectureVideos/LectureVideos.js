import React from "react";
import "./LectureVideos.css";
import ytposter from "../../assets/YT/poster.png";
import playbtn from "../../assets/YT/playbtn.png";
import { NavLink } from "react-router-dom";
import { IoCalendarOutline } from "react-icons/io5";
import { GoClock } from "react-icons/go";
import CryptoJS from 'crypto-js';
import moment from 'moment';
import toast, { Toaster } from "react-hot-toast";

const LectureVideos = ({ lecturesOfBatch, batchSlug }) => {
  function formatDateTime(inputDateTimeString) {
    console.log("Initail Date", inputDateTimeString)
    var date = new Date(inputDateTimeString);
    console.log("Dat", inputDateTimeString)
    var options = {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      hour12: true
    };
    var formattedDate = date.toLocaleString('en-US', options);
    // console.log("Date", formattedDate)
    return formattedDate;
  }

  const handleClick = (e, item) => {
    e.preventDefault();
    // console.log(item?.starting_date);
    let currentDate = moment(new Date()).format("DD-MM-YYYY");
    // let currentDay = currentDate.getDate();
    // console.log(moment(item?.starting_date , "DD-MM-YYYY HH:mm:ss").format('DD'))
    let lectDate = moment(item?.starting_date, "DD-MM-YYYY HH:mm:ss").format("DD-MM-YYYY");
    // console.log( currentDay + " "+  lectDay);
    if (moment(currentDate, "DD-MM-YYYY").isBefore(moment(lectDate, "DD-MM-YYYY"))) {
      e.preventDefault();
      toast.error("Lecture not Started.")
    } else {
      let secretKey = "SDCAMPUS"
      let hashKey = CryptoJS.AES.encrypt(String(item?._id), secretKey).toString()
      const hasKeyText = CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(hashKey));
      window.location.href = `/live-lecture/${batchSlug}/${hasKeyText}`
    }
    // currentDate = currentDate.getDate()
  }
  console.log("LEc", lecturesOfBatch)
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

              <NavLink key={index} to={`/live-lecture/${batchSlug}/${hasKeyText}`} onClick={(e) => handleClick(e, item)}>
                <div className="yt_box" key={index}>
                  {/* <img src={ytposter} alt="ytPoster" /> */}
                  <img src={playbtn} alt="playbtn" className="play_btn_lecture" />
                  <div className="yt_description">
                    <h1 style={{ color: "#000" }}>{item.lectureTitle}</h1>

                    <div className="descrip_mid">
                      <div className="left_descrip">
                        <IoCalendarOutline />{" "}
                        <span>
                          {" "}
                          Start on{" "}
                          <span style={{ color: "#000" }}>{formatDateTime(item?.starting_date)}</span>
                        </span>

                      </div>
                      <div className="right_descrip">
                        {/* <span>
                          {" "}
                          By : {" "}
                          <span className="primary_color">{item?.teacher?.name !== "" ? item?.teacher?.name : "To Be Assigned"}</span>
                        </span> */}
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
        {/* <Toaster /> */}
      </div>
    </>
  );
};

export default LectureVideos;
