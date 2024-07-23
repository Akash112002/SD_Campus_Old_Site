import React, { useState, useEffect } from "react";
import "./WhySD.css";
import teachingimg from "../../../assets/teachingimg.png";
import tab from "../../../assets/tabview.png";
import phone from "../../../assets/phoneview.png";
import ArrowCircleRightOutlinedIcon from "@mui/icons-material/ArrowCircleRightOutlined";
import Slider from "react-slick";
import { pushToDataLayer } from "../../../gtm/gtm";

const WhySD = () => {
  const videoUrls = [
    "https://www.youtube.com/embed/nj0BDbqmy9k",
    "https://www.youtube.com/embed/EFyAN4NyX04",
    "https://www.youtube.com/embed/9-W3vHU8pkA",
    "https://www.youtube.com/embed/rnh0961GmJM",
    "https://www.youtube.com/embed/bNg-p69Ueh8",
    // Add more video URLs here as needed
  ];

  const settings = {
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  const [randomVideoUrl, setRandomVideoUrl] = useState("");

  useEffect(() => {
    // Function to get a random item from an array
    const getRandomItem = (array) => {
      return array[Math.floor(Math.random() * array.length)];
    };

    // Set a random video URL when the component mounts
    setRandomVideoUrl(getRandomItem(videoUrls));
  }, []); // Empty dependency array ensures this runs only once on mount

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

          <Slider {...settings}>
            {videoUrls?.map((item, index) => {
              return (
                <div className="banner" key={index}>
                  <div className="frame_cont"
                    onClick={() => {
                      console.log({
                        event: "view_demo_video",
                        demo_video_url: item,

                        ecommerce: {


                        },
                      })
                      pushToDataLayer({
                        ecommerce: null, // Clear the previous ecommerce object.
                      });
                      pushToDataLayer({


                        event: "view_demo_video",
                        demo_video_url: item,

                        ecommerce: {


                        },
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
          </Slider>
          <div>
            {/* <img src={tab} alt="" className="float_device tablet" />
            <img src={phone} alt="" className="float_device phone" /> */}
          </div>
        </div >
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
            <div className="points">
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Live & Scheduled Lectures
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Live One to One Doubt Solving Sessions
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Daily Practice Papers
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Expert Faculty Team
              </p>
              {/* <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Subject Wise Mock Test
              </p> */}
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Complete Structured Study Material
              </p>
              {/* <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Individual Progress Tracking
              </p>
              <p>
                <ArrowCircleRightOutlinedIcon style={{ color: "#b042f5" }} />
                Comprehensive Syllabus Coverage & Practice
              </p> */}
            </div>
          </div>
        </div>
      </div >
    </>
  );
};

export default WhySD;
