import React from "react";
import "./LectureVideos.css";
import ytposter from "../../assets/YT/poster.png";
import playbtn from "../../assets/YT/playbtn.png";
import { NavLink, useNavigate } from "react-router-dom";
import { IoCalendarOutline } from "react-icons/io5";
import { GoClock } from "react-icons/go";
import CryptoJS from 'crypto-js';
import moment from 'moment';
import toast, { Toaster } from "react-hot-toast";
import NotFound from "../NotFound/NotFound";



function parseDate(dateString) {

  const [day, month, year, hour, minute, second] = dateString.split(/[- :]/);
  return new Date(year, month - 1, day, hour, minute, second);
}

const LectureVideos = ({ lecturesOfBatch, batchSlug, from }) => {
  const navigate = useNavigate()
  function formatDateTime(inputDateTimeString) {
    // var date = new Date(inputDateTimeString);
    var date = moment(inputDateTimeString, "DD-MM-YYYY HH:mm:ss").format("MMM Do YYYY, h:mm A")
    var options = {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      hour12: true
    };
    var formattedDate = date.toLocaleString('en-US', options);

    // return formattedDate;
    return date;
  }



  const handleClick = (e, item) => {
    e.preventDefault();
    const d = new Date();
    const curr_date = new Date();



    const startDate = parseDate(item?.starting_date);
    // const endDate = parseDate(item?.ending_date);

    if (curr_date >= startDate) {
      if (item?.lecture_type == "TWOWAY") {
        window.location.href = `/live-class/${item?._id}/${item?.batchDetails?.batchSlug}`;
        // window.open('https://play.google.com/store/apps/details?id=com.sdcampus.app&pcampaignid=web_share&pli=1')
      }

      if (item?.lecture_type == "YT") {
        let secretKey = "SDCAMPUS";
        let hashKey = CryptoJS.AES.encrypt(
          String(item?._id),
          secretKey
        ).toString();
        const hasKeyText = CryptoJS.enc.Base64.stringify(
          CryptoJS.enc.Utf8.parse(hashKey)
        );
        window.open(
          `/learning/live-lecture/${item?.batchDetails?.batchSlug}/${hasKeyText}/1`
        );
      }
    } else if (curr_date <= startDate) {
      toast.error(`Lecture is scheduled for ${item?.starting_date}`);
    } else {
      toast.error("Time exceeded..");
      // window.open(`/live/${item?.commonName}`)
    }



    // currentDate = currentDate.getDate()
  }

  return (
    <>
      <div className="top_educators_yt" data-aos="fade-right">
        <div className="top_educators_yt_container">
          {lecturesOfBatch?.length !== 0 ? (lecturesOfBatch?.map((item, index) => {
            //  const hash = SHA256(String(item.id));

            let secretKey = "SDCAMPUS"
            let hashKey = CryptoJS.AES.encrypt(String(item?._id), secretKey).toString()
            //  only alphanumeric key 
            const hasKeyText = CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(hashKey));
            return (

              <NavLink key={index} onClick={(e) => handleClick(e, item)}>
                {/* // <NavLink key={index} to={from == 'after-login' ? `/learning/live-lecture/${batchSlug}/${hasKeyText}` : `/live-lecture/${batchSlug}/${hasKeyText}`} onClick={(e) => handleClick(e, item)}> */}
                <div className="yt_box" key={index}>
                  {/* <img src={ytposter} alt="ytPoster" /> */}
                  <img src={playbtn} alt="playbtn" className="play_btn_lecture" />
                  <div className="yt_description">
                    <h1 style={{ color: "#000" }}>{item.lectureTitle ? item?.lectureTitle : item?.lecture_title}</h1>

                    <div className="descrip_mid">
                      <div className="left_descrip">
                        <IoCalendarOutline />{" "}
                        <span>
                          {" "}
                          Start on{" "}
                          <span style={{ color: "#000" }}>

                            {formatDateTime(item?.starting_date)}

                          </span>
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
          })) : <NotFound title='Lecture' />}
        </div>
        {/* <Toaster /> */}
      </div>
    </>
  );
};

export default LectureVideos;
