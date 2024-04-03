import React from "react";
import "./FeedDetails.css";
import feedBanner from "../../../../assets/feedBanner.png";
import { GrView } from "react-icons/gr";
import { IoIosHeartEmpty } from "react-icons/io";
import { GoCommentDiscussion } from "react-icons/go";
import { RxAvatar } from "react-icons/rx";
import { BsThreeDotsVertical } from "react-icons/bs";
import { AiOutlineSend } from "react-icons/ai";

const FeedDetails = () => {
  return (
    <>
      <div className="feed_details_wrapper">
        <div className="feed_detials_container">
          <img src={feedBanner} alt="" />
          <h1>
            A journey of innovation, Growth & Success Lorem Ipsum is simply
            dummy text of the printing and{" "}
          </h1>

          <div className="user_detail_cmnt">
            <div className="user_detail_container">
              {" "}
              <RxAvatar className="feed_detail_icon" />
              <div>
                <p>Dinesh Kumar</p>
                <p>5 min. ago</p>
              </div>
            </div>

            <div className="feed_post_content">
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.Lorem Ipsum is simply dummy text of the printing and
                typesetting industry.Lorem Ipsum is sd text of the printing and
                typesetting industry.Lorem Ipsum is simply dummy text of the
                printing and typesetting industry.Lorem Ipsum is simply dummy
                text of the printing and typesetting industry.Lorem Ipsum is
                simply dummy text of the printing and typesetting industry.Lorem
                Ipsum is simply dummy text of the printing and typesetting
                industry.
              </p>

              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.Lorem Ipsum is simply dummy text of the printing and
                typesetting industry.Lorem Ipsum is sd text of the printing and
                typesetting industry.Lorem Ipsum is simply dummy text of the
                printing and typesetting industry.Lorem Ipsum is simply dummy
                text of the printing and typesetting industry.Lorem Ipsum is
                simply dummy text of the printing and typesetting industry.Lorem
                Ipsum is simply dummy text of the printing and typesetting
                industry.
              </p>
            </div>

            <div>
              <p style={{ border: "1px solid #dfdfdf" }}></p>

              <div className="mid_lower_contents">
                <div className="post_view">
                  <GrView className="feed_icon" />
                  100 Views
                </div>
                <div className="post_likes">
                  <IoIosHeartEmpty className="feed_icon" />
                  1.2k
                </div>
                <div className="post_comments">
                  <GoCommentDiscussion className="feed_icon" />
                  20
                </div>
              </div>

              <p style={{ border: "1px solid #dfdfdf" }}></p>
            </div>

            <div className="feed_post_cmnt">
              <p>Comments (20)</p>

              <div className="feed_post_main_cmnts">
                {" "}
                <RxAvatar className="feed_detail_icon" />
                <div className="main_cmnt_container">
                  <div className="main_cmnt_left">
                    <div className="cmnt_name_container">
                      {" "}
                      <p>Ajay Singh . </p> <pspan>5 mintues ago</pspan>
                    </div>

                    <p className="user_main_cmnt">
                      Hi, Kindly call at 080-49232873 for purchase related
                      information so that team can help you.
                    </p>
                    <p className="cmnt_lower">1 Reply</p>
                  </div>
                  <div className="main_cmnt_right">
                    <BsThreeDotsVertical />
                  </div>
                </div>
              </div>

              <div className="reply_cmnt">
                <RxAvatar className="feed_detail_icon" />
                <div className="reply_cmnt_container">
                  <div className="reply_cmnt_left">
                    <div className="cmnt_name_container">
                      {" "}
                      <p>Akash Gupta . </p> <span>5 mintues ago</span>
                    </div>

                    <p className="user_main_cmnt">
                      Hi, Kindly call at 080-49232873 for purchase related
                      information so that team can help you.
                    </p>
                    <p className="cmnt_lower">2 Likes</p>
                  </div>
                  <div className="reply_cmnt_right">
                    <BsThreeDotsVertical />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="lower_cmnt_box">
        <div className="lower_cmnt_box_container">
          <RxAvatar className="feed_detail_icon" />
          <div className="input_box_container">
            {" "}
            <input type="text" placeholder="Add a comment..." />
          </div>
          <div className="cmnt_box_btn">
            <AiOutlineSend className="send_btn_icon" />
          </div>
        </div>
      </div>
    </>
  );
};

export default FeedDetails;
