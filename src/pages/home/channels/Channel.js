import React, { useState } from "react";
import "./Channel.css";
import { MdOutlineTouchApp } from "react-icons/md";
import channel from "../../../assets/channel.png";

const Channel = () => {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribeClick = (subscribeLink) => () => {
    console.log(subscribeLink);
    if (!subscribed) {
      // Perform any additional actions if needed when the user subscribes
      setSubscribed(true);
    }
    window.open(subscribeLink, "_blank");
  };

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
      <div className="channel_wrapper" data-aos="fade-up">
        <div className="top_title" data-aos="fade-up">
          <h2>SD Campus YouTube Channels</h2>
          <p>
            Explore our YouTube channels and subscribe for free access to
            quality education.
          </p>
        </div>

        <div className="channel_Container" data-aos="fade-up">
          {yt_channel.map((item, index) => (
            <div
              className="channel_box"
              key={index}
              onClick={handleSubscribeClick(item.subLink)}
            >
              <img src={item.img} alt="" />
              <h2>{item.title}</h2>
              {/* <div className="subs_videos">
                <p>{item.subs}</p>
              </div> */}

              {/* <button >
                <MdOutlineTouchApp className="channel_icon" />
                Subscribe
              </button> */}
            </button> * /}
            </div>
          ))}
      </div>
    </div >
    </>
  );
};

export default Channel;
