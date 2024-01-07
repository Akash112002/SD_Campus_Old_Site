import React, { useContext, useEffect } from "react";
import "./VideoBox.css";
import ytposter from "../../assets/YT/poster.png";
import playbtn from "../../assets/YT/playbtn.png";
import { NavLink } from "react-router-dom";
import { CoursesData } from "../../context/courses/Courses";
import ReactPlayer from "react-player";

const VideoBox = ({ yt_title, view }) => {
  const { getallYoutube, youtube } = useContext(CoursesData)
  useEffect(() => {
    getallYoutube()
  }, [])

  const top_educators_videos = [
    {
      img: ytposter,
      title:
        "2 लाख से अधिक पद सबसे बड़ी भर्ती | Railway New Vacancy 2023 | Railway Bharti Latest Update 2023",
      owner: "Sanjay Sir",
    },
    {
      img: ytposter,
      title:
        "2 लाख से अधिक पद सबसे बड़ी भर्ती | Railway New Vacancy 2023 | Railway Bharti Latest Update 2023",
      owner: "Sanjay Sir",
    },
    {
      img: ytposter,
      title:
        "2 लाख से अधिक पद सबसे बड़ी भर्ती | Railway New Vacancy 2023 | Railway Bharti Latest Update 2023",
      owner: "Sanjay Sir",
    },
    {
      img: ytposter,
      title:
        "2 लाख से अधिक पद सबसे बड़ी भर्ती | Railway New Vacancy 2023 | Railway Bharti Latest Update 2023",
      owner: "Sanjay Sir",
    },
  ];
  return (
    <>
      <div className="top_educators_yt" data-aos="fade-right">
        <div className="top_educators_yt_upper">
          <h1>{yt_title}</h1>
          <NavLink to="./view-all">
            <p>{view}</p>
          </NavLink>
        </div>

        <div className="top_educators_yt_container">
          {youtube?.data?.map((item, index) => (
            <div className="yt_box" key={index}>
              {/* <img src={ytposter} alt="ytPoster" /> */}
              <div className="frame_cont_category_page">
                <ReactPlayer
                  // url='https://www.youtube.com/embed/88p3XuyAFMs?si=YCQ8quufBbn8u0EW'
                  url={item?.video_url}
                  light={true}
                  playing
                  width='100%'
                  height='200px'
                  playIcon={<img src={playbtn} alt="playbtn" className="yt_play_btn" />}
                />
                {/* <iframe
                  id="frame"
                  // src={item?.video_url}
                  src="https://www.youtube.com/embed/88p3XuyAFMs?si=YCQ8quufBbn8u0EW"
                  title="YouTube video player"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe> */}
              </div>
              <div className="yt_description">
                <h1>{item.title}</h1>

                {/* <p>
                  By: <span className="primary_color">{item.owner}</span>
                </p> */}
              </div>

            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default VideoBox;
