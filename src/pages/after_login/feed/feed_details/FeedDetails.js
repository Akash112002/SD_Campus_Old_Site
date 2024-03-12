import React from "react";
import "./FeedDetails.css";
import feedBanner from "../../../../assets/feedBanner.png";
import { RxAvatar } from "react-icons/rx";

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
         
          </div>
        </div>
      </div>
    </>
  );
};

export default FeedDetails;
