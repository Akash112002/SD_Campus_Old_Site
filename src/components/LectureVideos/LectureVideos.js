import React from "react";
import "./LectureVideos.css";
import ytposter from "../../assets/YT/poster.png";
import playbtn from "../../assets/YT/playbtn.png";
import { NavLink } from "react-router-dom";
import { IoCalendarOutline } from "react-icons/io5";
import { GoClock } from "react-icons/go";

const LectureVideos = () => {
  const lecture_videos = [
    {
      img: ytposter,
      title:
        "2 लाख से अधिक पद सबसे बड़ी भर्ती | Railway New Vacancy 2023 | Railway Bharti Latest Update 2023",
      owner: "Sanjay Sir",
      startDate: "20 Sep 2023",
      duration: "01:30:15",
    },
    {
      img: ytposter,
      title:
        "2 लाख से अधिक पद सबसे बड़ी भर्ती | Railway New Vacancy 2023 | Railway Bharti Latest Update 2023",
      owner: "Sanjay Sir",
      startDate: "20 Sep 2023",
      duration: "01:30:15",
    },
    {
      img: ytposter,
      title:
        "2 लाख से अधिक पद सबसे बड़ी भर्ती | Railway New Vacancy 2023 | Railway Bharti Latest Update 2023",
      owner: "Sanjay Sir",
      startDate: "20 Sep 2023",
      duration: "01:30:15",
    },
    {
      img: ytposter,
      title:
        "2 लाख से अधिक पद सबसे बड़ी भर्ती | Railway New Vacancy 2023 | Railway Bharti Latest Update 2023",
      owner: "Sanjay Sir",
      startDate: "20 Sep 2023",
      duration: "01:30:15",
    },
  ];

  return (
    <>
      <div className="top_educators_yt" data-aos="fade-right">
        <div className="top_educators_yt_container">
          {lecture_videos.map((item, index) => (
            <NavLink to="/live-lecture">
              <div className="yt_box" key={index}>
                <img src={ytposter} alt="ytPoster" />

                <div className="yt_description">
                  <h1 style={{ color: "#000" }}>{item.title}</h1>

                  <div className="descrip_mid">
                    <div className="left_descrip">
                      <IoCalendarOutline />{" "}
                      <span>
                        {" "}
                        Start on{" "}
                        <span style={{ color: "#000" }}>{item.startDate}</span>
                      </span>
                    </div>
                    <div className="right_descrip">
                      <GoClock /> {item.duration}
                    </div>
                  </div>

                  <p>
                    By: <span className="primary_color">{item.owner}</span>
                  </p>
                </div>
                <img src={playbtn} alt="playbtn" className="yt_play_btn" />
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
};

export default LectureVideos;
