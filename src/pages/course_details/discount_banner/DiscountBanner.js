import React from "react";
import "./DiscountBanner.css";

const DiscountBanner = () => {
  return (
    <>
      <div className="discount_wrapper">
        <div className="discount_left">
          <h1>SSC Foundation Mastery - Live Course</h1>
          <h2>
            ₹1,499
            <span>
              <del>₹7,999</del>
            </span>
            <span>(Saved ₹6,500)</span>
          </h2>
        </div>
        <div className="discount_right">
          <button>Buy Now</button>
        </div>
      </div>
    </>
  );
};

export default DiscountBanner;
