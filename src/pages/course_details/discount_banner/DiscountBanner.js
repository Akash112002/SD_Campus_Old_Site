import React from "react";
import "./DiscountBanner.css";
import CheckoutPopup from "../../checkout_popup/CheckoutPopup";

const DiscountBanner = ({ course }) => {
  return (
    <>
      <div className="discount_wrapper" data-aos="fade-right">
        <div className="discount_left">
          <h1>{course?.batchName}</h1>
          <h2>
            ₹1,499
            <span className="old_price">
              <del>₹7,999</del>
            </span>
            <span className="saved_amount">(Saved ₹6,500)</span>
          </h2>
        </div>
        <div className="discount_right">
          <CheckoutPopup course={course} />
        </div>
      </div>
    </>
  );
};

export default DiscountBanner;
