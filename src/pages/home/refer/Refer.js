import React from "react";
import "./Refer.css";
import giftimg from "../../../assets/giftcard.png";

const Refer = () => {
  return (
    <>
      <div className="refer_wrapper">
        <div className="refer_left_side">
          <h1>Refer friends to win SD Campus vouchers and Plus Subscription</h1>
          <p>
            For every successful referral win up to ₹2,500. Also, get 1 month
            plus subscription once
          </p>
          <button className="refer_btn"> Refer A Friend</button>
        </div>
        <div className="refer_right_side">
          <img src={giftimg} alt="gifrcard" />
        </div>
      </div>
    </>
  );
};

export default Refer;
