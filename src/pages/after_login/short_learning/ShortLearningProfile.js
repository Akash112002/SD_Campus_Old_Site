import React, { useContext, useEffect, useState } from "react";
import "./ShortLearning.css";
import { CoursesData } from "../../../context/courses/Courses";
import NavBar from "../NavBar/NavBar";
import SideBar from "../../../components/Sidebar/SideBar";
import { PiShareFatLight } from "react-icons/pi";
import { IoEye } from "react-icons/io5";
import logo from "../../../assets/short-learning/learnLogo.png";
import reel1 from "../../../assets/short-learning/reel.png";
import reel2 from "../../../assets/short-learning/reel2.png";
import { useParams } from "react-router-dom";
import Loader from "../../../components/Loader/Loader";

const ShortLearningProfile = () => {


  //channel id from url
  const { channelId } = useParams()

  console.log('ehlllllll')

  console.log('channelId', channelId)
  //context
  const { getShortVideosByChannel,
    shortVideosDataByChannel, channelProfile,
    channelProfileData } = useContext(CoursesData)

  //fetching post
  useEffect(() => {
    if (channelId) {
      channelProfile({ channelId: channelId })
      getShortVideosByChannel({ channelId: channelId, page: 1, pageSize: 10 })
    }
  }, [channelId])

  //loading
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    if (shortVideosDataByChannel || channelProfileData) {
      console.log('Data', shortVideosDataByChannel)
      setLoading(false)
    }
  }, [shortVideosDataByChannel, channelProfileData])


  const allPosts = [
    {
      poster: reel1,
      title: "Most Powerful Batch for JNV EXAM",
      views: "3.5",
    },
    {
      poster: reel2,
      title: "Most Powerful Batch for JNV EXAM",
      views: "3.5",
    },
    {
      poster: reel1,
      title: "Most Powerful Batch for JNV EXAM",
      views: "3.5",
    },
    {
      poster: reel2,
      title: "Most Powerful Batch for JNV EXAM",
      views: "3.5",
    },
    {
      poster: reel2,
      title: "Most Powerful Batch for JNV EXAM",
      views: "3.5",
    },
    {
      poster: reel2,
      title: "Most Powerful Batch for JNV EXAM",
      views: "3.5",
    },
    {
      poster: reel2,
      title: "Most Powerful Batch for JNV EXAM",
      views: "3.5",
    },
  ];

  const { isSidebarExpanded } = useContext(CoursesData);
  return (
    <>
      <NavBar from="after-login" width={isSidebarExpanded ? 250 : 93} />
      <div>
        <SideBar />
        <div
          className={
            isSidebarExpanded
              ? "after-login-mid open-sidebar"
              : "after-login-mid closed-sidebar"
          }
          style={{ marginLeft: isSidebarExpanded ? "250px" : "100px" }}
        >
          {loading ? <Loader /> : <div className="short-learning-wrapper">
            <div className="short-learning-container">
              <div className="short-learning-upper">
                <div className="short-left">
                  <div className="short-left-img">

                    <img src={channelProfileData?.profile} alt="logo" />
                  </div>
                </div>
                <div className="short-right">
                  <h1>{channelProfileData?.name}</h1>
                  <p className="short-learning-descrip">
                    {channelProfileData?.description}{" "}
                    <span style={{ color: "var(--primaryColor)" }}>more</span>
                  </p>
                  <div className="learning-detail">
                    <div>
                      <h2>{channelProfileData?.shortCount}</h2>
                      <p>Shorts</p>
                    </div>
                    <span>│</span>
                    <div>
                      <h2>{channelProfileData?.viewCount}</h2>
                      <p>Views</p>
                    </div>
                    <span>│</span>
                    <div>
                      <h2>{channelProfileData?.likeCount}</h2>
                      <p>Likes</p>
                    </div>
                  </div>
                  <button>Follow</button>
                </div>
                <PiShareFatLight className="learning-share-btn" />
              </div>
              <div className="short-learning-lower">
                <div className="lower-header1">
                  <h2>All posts (50)</h2>
                </div>
                <p style={{ border: "1px solid #dfdfdf" }}> </p>
                <div className="learning-posts">
                  {allPosts.map((item, index) => (
                    <div key={index}>
                      <div className="reel-container">
                        {" "}
                        <div className="main-page-img-container">
                          {" "}
                          <img src={item.poster} alt="poster" />
                          <div className="black-shadow2"></div>
                          <div className="reel-detail">
                            {" "}
                            <p>{item.title}</p>
                            <p
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
                              }}
                            >
                              <IoEye />
                              {item.views}K
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>}
        </div>
      </div>
    </>
  );
};

export default ShortLearningProfile;
