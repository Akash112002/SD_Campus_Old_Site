import React, { useContext } from "react";
import "./Feeds.css";
import feedIcon from "../../../assets/feedicon.png";
import feedImg from "../../../assets/feedImg.png";
import { GrView } from "react-icons/gr";
import { IoIosHeartEmpty } from "react-icons/io";
import { GoCommentDiscussion } from "react-icons/go";
import { RxAvatar } from "react-icons/rx";
import { NavLink } from "react-router-dom";
import NavBar from "../NavBar/NavBar";
import SideBar from "../../../components/Sidebar/SideBar";
import { CoursesData } from "../../../context/courses/Courses";

const Feeds = () => {
  const { setSidebarExpanded, isSidebarExpanded } = useContext(CoursesData)
  const feed_posts = [
    {
      title: "SSC Foundation Mastery Live",
      time: "5 min ago",
      icon: feedIcon,
      poster: feedImg,
      views: "2100",
      likes: "1.2k",
      comments: "50",
      user_name: "Abhishek Singh",
      comment_time: "7 minutes ago",
      user_cmnt:
        "Hi, Kindly call at 080-49232873 for purchase related information so that team can help you.",
    },
    {
      title: "SSC Foundation Mastery Live",
      time: "5 min ago",
      icon: feedIcon,
      poster: feedImg,
      views: "2100",
      likes: "1.2k",
      comments: "50",
      user_name: "Abhishek Singh",
      comment_time: "7 minutes ago",
      user_cmnt:
        "Hi, Kindly call at 080-49232873 for purchase related information so that team can help you.",
    },
    {
      title: "SSC Foundation Mastery Live",
      time: "5 min ago",
      icon: feedIcon,
      poster: feedImg,
      views: "2100",
      likes: "1.2k",
      comments: "50",
      user_name: "Abhishek Singh",
      comment_time: "7 minutes ago",
      user_cmnt:
        "Hi, Kindly call at 080-49232873 for purchase related information so that team can help you.",
    },
    {
      title: "SSC Foundation Mastery Live",
      time: "5 min ago",
      icon: feedIcon,
      poster: feedImg,
      views: "2100",
      likes: "1.2k",
      comments: "50",
      user_name: "Abhishek Singh",
      comment_time: "7 minutes ago",
      user_cmnt:
        "Hi, Kindly call at 080-49232873 for purchase related information so that team can help you.",
    },
    {
      title: "SSC Foundation Mastery Live",
      time: "5 min ago",
      icon: feedIcon,
      poster: feedImg,
      views: "2100",
      likes: "1.2k",
      comments: "50",
      user_name: "Abhishek Singh",
      comment_time: "7 minutes ago",
      user_cmnt:
        "Hi, Kindly call at 080-49232873 for purchase related information so that team can help you.",
    },
  ];

  return (
    <> <NavBar from='after-login' />
      <div>
        {" "}
        <SideBar />
        <div className="after-login-mid" style={{ marginLeft: isSidebarExpanded ? '270px' : '100px' }}>
          <div className="feed_wrapper">
            <div className="feed_container">
              {feed_posts.map((item, index) => (
                <NavLink to="/feed-details">
                  <div key={index} className="feed_post">
                    <div className="feed_post_upper">
                      <img src={item.icon} alt="" />
                      <div>
                        <p className="feed_post_title">{item.title}</p>
                        <p>{item.time}</p>
                      </div>
                    </div>
                    <div className="feed_post_mid">
                      <div className="feed_poster_img">
                        <img src={item.poster} />
                      </div>
                      <div className="mid_lower_contents">
                        <div className="post_view">
                          <GrView className="feed_icon" />
                          {item.views}
                        </div>
                        <div className="post_likes">
                          <IoIosHeartEmpty className="feed_icon" />
                          {item.likes}
                        </div>
                        <div className="post_comments">
                          <GoCommentDiscussion className="feed_icon" />
                          {item.comments}
                        </div>
                      </div>
                    </div>
                    <p style={{ border: "1px solid #dfdfdf" }}></p>
                    <div className="feed_post_lower">
                      <div className="avatar_container">
                        {" "}
                        <RxAvatar className="user_avatar" />
                      </div>

                      <div className="user_cmnt_detail">
                        <p className="feed_cmnt_upper">
                          <span className="feed_username">{item.user_name}</span>{" "}
                          &nbsp;
                          <span className="feed_cmnt_time">
                            {item.comment_time}
                          </span>
                        </p>
                        <p className="user_cmnts">{item.user_cmnt}</p>
                      </div>
                    </div>
                  </div>
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Feeds;
