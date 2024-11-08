import React from "react";
import "./DoubtPostModal.css";
import { Avatar, Divider } from "@mui/material";
import { IoIosHeart } from "react-icons/io";
import sample from "../../../../assets/after-login-banner.png";
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { BiCommentDetail } from "react-icons/bi";

const DoubtPostModal = ({ doubtOpen, setDoubtOpen }) => {
  return (
    <div className="doubt-post-parent">
      <div className="post-details">
        <div className="post-details-left">
          <div className="post-details-left-user-profile">
            <Avatar />
          </div>
          <div className="post-details-left-batch-detail">
            <div className="post-details-left-batch-name">Anmol Singh</div>
            <div className="post-details-left-user-name">56 min ago</div>
          </div>
        </div>

        <div className="post-details-right">
          <BsThreeDotsVertical className="feed_icon" />
        </div>
      </div>
      <Divider />
      <div className="post-title">
        24 Questions or 7 Question ke answer kay hai?
      </div>
      <div className="post-content" onClick={() => setDoubtOpen(true)}>
        <img src={sample} />
      </div>
      <Divider />
      <div className="post-comments">
        {/* <div className="post-comments-user-profile">
          <Avatar />
        </div>
        <div className="post-comments-user-comment-box">
          <div className="post-comments-user-name">
            Ajay Singh . 5 minutes ago
          </div>
          <div className="post-comments-user-comment">
            Hi, Kindly call at 080-49232873 for purchase related information so
            that team can help you.
          </div>
        </div> */}
        <div className="doubt-like">
          <IoIosHeart className="doubt_icon" />
        </div>
        <div className="doubt-view">
          {" "}
          <MdOutlineRemoveRedEye className="doubt_icon" />
        </div>

        <div className="doubt-comment">
          <BiCommentDetail className="doubt_icon" />
          Comments
        </div>
      </div>
    </div>
  );
};

export default DoubtPostModal;
