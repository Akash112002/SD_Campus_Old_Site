import React from "react";
import "./Refer.css";
import giftimg from "../../../assets/giftcard.png";

const Refer = () => {
  return (
    <>
      <div className="refer_wrapper" data-aos="fade-right">
        <div className="refer_left_side">
          <h1>Refer friends to win SD Campus vouchers and Plus Subscription</h1>
          <p>
            Share app to your friends to learn and crack the exam For every
            successful referral win up to <b>21 INR</b> & your friend will get{" "}
            <b>51 INR</b>.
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
