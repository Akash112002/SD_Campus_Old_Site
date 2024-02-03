import React from "react";
import "./Channel.css";
import { MdOutlineTouchApp } from "react-icons/md";
import channel from "../../../assets/channel.png";

const Channel = () => {
  const yt_channel = [
    {
      img: channel,
      title: "SD Campus",
      subs: "17.1K Subs",
      videos: "807 Videos",
    },
    {
      img: channel,
      title: "SD Campus",
      subs: "17.1K Subs",
      videos: "807 Videos",
    },
    {
      img: channel,
      title: "SD Defence",
      subs: "17.1K Subs",
      videos: "807 Videos",
    },
  ];

  return (
    <>
      <div className="channel_wrapper" data-aos="fade-up">
        <div className="top_title" data-aos="fade-up">
          <h1>SD Campus Youtube Channels</h1>
        </div>

        <div className="channel_Container" data-aos="fade-up">
          {yt_channel.map((item, index) => (
            <div className="channel_box" key={index}>
              <img src={channel} alt="" />
              <h2>{item.title}</h2>
              <div className="subs_videos">
                <p>{item.subs}</p>|<p>{item.videos}</p>
              </div>
              <button>
                <MdOutlineTouchApp className="channel_icon" />
                Subscribe
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Channel;
