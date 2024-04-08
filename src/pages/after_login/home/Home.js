import React, { useState } from "react";
import "./Home.css";
import banner from "../../../assets/after-login-banner.png";
import AfterLoginTabs from "../../../pages/after_login/LoginTabs";
import Wrapper from "../../../components/Wrapper/Wrapper";
import todayClasses from "../../../assets/todayclasses.png";
import { IoMdTime } from "react-icons/io";
import CourseExamBox from "../../../components/Course_Exam_Box/Course_Exam_Box";
import { GoGift } from "react-icons/go";
import { MdContentCopy } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { IoShareSocialOutline } from "react-icons/io5";
import referCoin from "../../../assets/coin1.png";
import channel from "../../../assets/channel.png";
import facebook from "../../../assets/socials/facebook.png";
import instagram from "../../../assets/socials/instagram.png";
import linkedin from "../../../assets/socials/linkedin.png";
import telegram from "../../../assets/socials/telegram.png";
import twitter from "../../../assets/socials/twitter.png";
import { MdOutlineRingVolume } from "react-icons/md";
import support from "../../../assets/support.png";
import { NavLink } from "react-router-dom";

const Home = ({ from }) => {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribeClick = (subscribeLink) => () => {
    console.log(subscribeLink);
    if (!subscribed) {
      // Perform any additional actions if needed when the user subscribes
      setSubscribed(true);
    }
    window.open(subscribeLink, "_blank");
  };

  const today_classes = [
    {
      img: todayClasses,
      title: "SHAKTI Batch for Sainik School",
      time: "9:00 AM to 12:00 PM  ",
    },
    {
      img: todayClasses,
      title: "SHAKTI Batch for Sainik School",
      time: "9:00 AM to 12:00 PM  ",
    },
    {
      img: todayClasses,
      title: "SHAKTI Batch for Sainik School",
      time: "9:00 AM to 12:00 PM  ",
    },
  ];

  const yt_channel = [
    {
      img: "https://yt3.googleusercontent.com/SVSWQ6Vtnmg5wln74I43yIBwaQq8dhJExplH7ePGvpNMEqKx6OA8rSD49hXSeIbA1MAv5-coMA=s176-c-k-c0x00ffffff-no-rj",
      title: "SD Teaching Exams",
      subs: "126K+ Subscribers",
      subLink:
        "https://www.youtube.com/channel/UC1o9hfvby_ns1sJIKEq9LFQ?sub_confirmation=1",
    },
    {
      img: channel,
      title: "SD Campus",
      subs: "25K+ Subscribers",
      subLink:
        "https://www.youtube.com/channel/UCXi36lfrMGc3oH-OFC_1EtA?sub_confirmation=1",
    },
    {
      img: "https://yt3.googleusercontent.com/em43c-kGltQpG6yTkAVsSX1LPry_Hd1bPA9_SqtVS61IUMUjhkmRObLzOERIVAOw5gp4yxhiEMQ=s176-c-k-c0x00ffffff-no-rj",
      title: "SD Defence",
      subs: "5K+ Subscribers",
      subLink:
        "https://www.youtube.com/channel/UCJV4EWNn-3pY2j64E_t2ezA?sub_confirmation=1",
    },
  ];

  return (
    <>
      <div className="after_login_home">
        <div className="after_login_banner">
          <img src={banner} alt="imgBanner" />
        </div>

        {/* <div
          className="after_login_lower_container"
          style={{ padding: "10px" }}
        >
          {" "}
          <h1>Popular Courses</h1>
          <AfterLoginTabs from={from} />
        </div>

        <section className="top_educators">
          <Wrapper>
            <TopEducators />
          </Wrapper>
        </section> */}

        <div className="today_classes_wrapper">
          <div className="today_classes">
            <h1>Today’s Classes</h1>
            <p style={{ border: "1px solid #dfdfdf" }}></p>

            <div className="today_classes_container">
              {today_classes.map((item, index) => (
                <div className="today_class_box">
                  <div>
                    <img src={item.img} alt="img" />
                  </div>
                  <div className="class_descrip">
                    <h2>{item.title}</h2>
                    <p>
                      <IoMdTime className="class_timimg_icon" />
                      {item.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="offering_courses_wrapper">
          <div>
            <h1>Offering Courses for UP Police </h1>
            <NavLink to="view_more">
              <p>View More</p>
            </NavLink>
          </div>

          <div>
            <CourseExamBox />
          </div>
        </div>

        <div className="shishak_refer_earn">
          <div
            className="shishak_refer_earn_container"
            style={{ borderRadius: "10px" }}
          >
            <div
              className="shishak_refer_earn_upper"
              style={{ background: "#fff" }}
            >
              <div className="shishak_upper_left">
                <div
                  className="refer_gift_container"
                  style={{ marginBottom: "10px" }}
                >
                  <GoGift className="gift_icon" />
                  <p>REFER AND EARN</p>
                </div>
                <h2>Learn Together. Earn Together</h2>
                <p>
                  Invite your Friends to join Sd Campus. You get upto 20% of the
                  purchase amount as Paytm cashback on your friend’s purchase.
                  Your friends get upto 10% discount on their purchase with your
                  code
                </p>
              </div>
              <div className="shishak_upper_right">
                <img src={referCoin} alt="refercoin" />
              </div>
            </div>
            <div className="shishak_refer_earn_lower home_refer_earn">
              <div className="home_code_copy">
                <p>SDV23Z</p>
                <MdContentCopy />
              </div>
              <div className="home_invite">
                <FaWhatsapp />
                <p>Invite Your Friends</p>
              </div>
              <div className="home_share_icon">
                <IoShareSocialOutline />
              </div>
            </div>
          </div>
        </div>

        <div className="after_login_channel">
          <div className="chanel_top_title" data-aos="fade-up">
            <h2>SD Campus YouTube Channels</h2>
          </div>

          <p style={{ border: "1px solid #dfdfdf" }}></p>

          <div className="after_login_channel_Container" data-aos="fade-up">
            {yt_channel.map((item, index) => (
              <div
                className="after_login_channel_box"
                key={index}
                onClick={handleSubscribeClick(item.subLink)}
              >
                <img src={item.img} alt="" />
                <h2>{item.title}</h2>
              </div>
            ))}
          </div>
        </div>

        <div className="learning_bottom_section">
          <div className="need_our_help">
            <div className="need_help_left_side">
              <p>Need Our Help?</p>
              <button className="call_button">
                <MdOutlineRingVolume className="help_icon" /> Call +91
                7428394520
              </button>
              <button className="wp_button">
                {" "}
                <FaWhatsapp className="help_icon" />
                Chat on WhatsApp
              </button>
            </div>
            <div className="need_help_right_side">
              <img src={support} alt="support" />
            </div>
          </div>
          <div className="join_us">
            <h2>Join US On</h2>
            <p style={{ border: "1px solid #dfdfdf" }}></p>
            <div className="social_media">
              <img src={facebook} alt="" />
              <img src={instagram} alt="" />
              <img src={linkedin} alt="" />
              <img src={telegram} alt="" />
              <img src={twitter} alt="" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
