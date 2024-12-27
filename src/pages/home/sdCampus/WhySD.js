import React, { useState, useEffect } from "react";
import "./WhySD.css";
import ArrowCircleRightOutlinedIcon from "@mui/icons-material/ArrowCircleRightOutlined";
import Slider from "react-slick";
import { pushToDataLayer } from "../../../gtm/gtm";
import p1 from "../../../assets/why sd/1.png";
import p2 from "../../../assets/why sd/2.png";
import p3 from "../../../assets/why sd/3.png";
import p4 from "../../../assets/why sd/4.png";
import p5 from "../../../assets/why sd/5.png";
import p6 from "../../../assets/why sd/6.png";
import mainimg from "../../../assets/whysd.png";
import { useNavigate } from "react-router-dom";
const WhySD = () => {
  // const videoUrls = [
  //   "https://www.youtube.com/embed/nj0BDbqmy9k",
  //   "https://www.youtube.com/embed/EFyAN4NyX04",
  //   "https://www.youtube.com/embed/9-W3vHU8pkA",
  //   "https://www.youtube.com/embed/rnh0961GmJM",
  //   "https://www.youtube.com/embed/bNg-p69Ueh8",
  // ];
  const navigate = useNavigate()
  const settings = {
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  const points = [
    {
      id: 0,
      img: p1,
      title: "Live & Scheduled Lectures",
    },

    {
      id: 1,
      img: p2,
      title: "Live One to One Doubt Solving Sessions",
    },
    {
      id: 2,
      img: p3,
      title: "Expert Faculty Team",
    },
    {
      id: 3,
      img: p4,
      title: "Daily Practice Papers",
    },
    {
      id: 4,
      img: p5,
      title: "Complete Structured Study Material",
    },
    {
      id: 5,
      img: p6,
      title: "Subject Wise Mock Test",
    },
  ];

  const bgColors = [
    "#FEFFC5",
    "#F2ECFF",
    "#D2FFD6",
    "#FEFFC5",
    "#F2ECFF",
    "#F2ECFF",
  ];

  // const [randomVideoUrl, setRandomVideoUrl] = useState("");

  // useEffect(() => {
  //   // Function to get a random item from an array
  //   const getRandomItem = (array) => {
  //     return array[Math.floor(Math.random() * array.length)];
  //   };

  //   // Set a random video URL when the component mounts
  //   setRandomVideoUrl(getRandomItem(videoUrls));
  // }, []); // Empty dependency array ensures this runs only once on mount

  return (
    <>
      <div className="why_sd_wrapper" data-aos="fade-up">
        <div className="left_side" data-aos="fade-up">
          {/* <div className="frame_cont">
            <iframe
              id="frame"
              src={randomVideoUrl}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div> */}

          {/* <Slider {...settings}>
            {videoUrls?.map((item, index) => {
              return (
                <div className="banner" key={index}>
                  <div
                    className="frame_cont"
                    onClick={() => {
                      pushToDataLayer({
                        ecommerce: null, // Clear the previous ecommerce object.
                      });
                      pushToDataLayer({
                        event: "view_demo_video",
                        isLoggedIn: localStorage?.getItem("isLoggedIn"),
                        demo_video_url: item,

                        ecommerce: {},
                      });
                    }}
                  >
                    <iframe
                      id="frame"
                      src={item}
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              );
            })}
          </Slider> */}

          <img src={mainimg} alt="" />
        </div>
        <div className="right_side" data-aos="fade-up">
          <div className="sd_detail">
            <h1>
              Why <span className="primary_color">SD Campus?</span>
            </h1>
            <p>
              SD Campus Is India’s Premier Learning Platform For Students In
              Classes 6 To 12. We Provide Affordable Access To Education With A
              Commitment To Excellence.
              {/* <br></br>
              <strong>We Provide</strong> */}
            </p>

            <div className="why-sd-points">
              {points.map((item, index) => (
                <div key={index} className="point-box">
                  <span style={{ backgroundColor: bgColors[index] }}>
                    <img src={item.img} alt="p1" />
                  </span>
                  <p>{item.title}</p>
                </div>
              ))}
            </div>
          </div>

          <button onClick={() => {

            if (localStorage.getItem('isLoggedIn')) {
              localStorage.setItem('index', 0)
              navigate('/learning/home')
            } else {
              navigate(`/login?ref=${window.location.origin}/learning${window?.location?.pathname}&source=why_sd_home-page`)
            }
          }}>get started</button>
        </div>
      </div>
    </>
  );
};

export default WhySD;
