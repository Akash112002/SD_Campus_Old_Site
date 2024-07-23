import React, { useState } from "react";
import "./Channel.css";
import { MdOutlineTouchApp } from "react-icons/md";
import channel from "../../../assets/channel.png";
import { pushToDataLayer } from "../../../gtm/gtm";

const Channel = () => {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribeClick = (subscribeLink, item) => () => {
    // console.log(subscribeLink);
    console.log({
      event: "view_youtube_channels",
      channel_name: item?.title,
      channel_subs: item?.subs,
      channel_videos: item?.videos,

      ecommerce: {


      },
    })
    pushToDataLayer({
      ecommerce: null, // Clear the previous ecommerce object.
    });
    pushToDataLayer({


      event: "view_youtube_channels",
      channel_name: item?.title,
      channel_subs: item?.subs,
      channel_videos: item?.videos,

      ecommerce: {


      },
    });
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
      subs: "165K+",
      videos: "7.5K",
      subLink:
        "https://www.youtube.com/channel/UC1o9hfvby_ns1sJIKEq9LFQ?sub_confirmation=1",
      subLink:
        "https://www.youtube.com/channel/UC1o9hfvby_ns1sJIKEq9LFQ?sub_confirmation=1",
    },
    {
      img: channel,
      title: "SD Campus",
      subs: "32.1K+ ",
      videos: "1.3K",
      subLink:
        "https://www.youtube.com/channel/UCXi36lfrMGc3oH-OFC_1EtA?sub_confirmation=1",
    },
    {
      img: "https://yt3.googleusercontent.com/fRyVlJbo2Hf5SS1qcMQxjyW6ur0j8JCnJuyE7F27OJdTC_EUMmE9a36iPeUnvTWxggAZK9e8sA=s176-c-k-c0x00ffffff-no-rj-mo",
      title: "SD Store",
      subs: "6K+",
      videos: "200+",
      subLink: "https://www.youtube.com/@sdstore_official",
    },
    {
      img: "https://yt3.googleusercontent.com/XCpTneh6aOlmNgGnQ8yE6Vm5Jecw6Wxpk4MSr1qjCRfjBwmH3r-Usy1wLSwQpV2fzU86tNamIA=s176-c-k-c0x00ffffff-no-rj-mo",
      title: "SD Sainik School",
      subs: "6K+",
      videos: "500+",
      subLink: "https://www.youtube.com/@sdsainikschool",
    },
    {
      img: "https://yt3.googleusercontent.com/kVMPgnqJwGSs3-uHg7-vYaBY6DzjX_kHAs49kDY8sfistL49vizgOzX2MC0UiWlz4ylRRR_jgAw=s176-c-k-c0x00ffffff-no-rj-mo",
      title: "SD JNV School",
      subs: "3K+",
      videos: "230+",
      subLink: "https://www.youtube.com/@SDJNVST",
    },
    {
      img: "https://yt3.googleusercontent.com/tte7JH5Z1klaALh-mH1I1phMIUqDBoVMW6DIaZDaG1uaqkAd8at0wni3FtZXgCeBd7mDc8V_PZY=s176-c-k-c0x00ffffff-no-rj-mo",
      title: "SD Study Abroad",
      subs: "1.5K+",
      videos: "120+",
      subLink: "https://www.youtube.com/@sdstudyabroad",
    },
  ];

  return (
    <>
      <div className="channel_wrapper" data-aos="fade-up">
        <div className="top_title" data-aos="fade-up">
          <h2>
            SD Campus{" "}
            <span style={{ color: "var(--secondaryColor)" }}>
              YouTube Channels
            </span>
          </h2>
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
              onClick={handleSubscribeClick(item.subLink, item)}
            >
              <img src={item.img} alt="" />
              <h2>{item.title}</h2>
              <div className="subs_videos">
                <p>
                  {item.subs} Subscribers | {item.videos} Videos
                </p>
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
