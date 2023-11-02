import React from "react";
import "./ApplyOffers.css";
import poster from "../../../assets/poster1.png";

const ApplyCoupon = () => {
  return (
    <>
      <div className="applyoffer_wrapper">
        <div className="applyoffer_left_side">
          <div className="coupon_code">
            <h3>Enter Coupon Code</h3>
            <p>APPLY</p>
          </div>
          <hr />
          <h3>Available Offers</h3>
          <div className="coupons">
            <div className="coupon_card">
              <span className="coupon_upper">
                <p className="coupon_code">XYZU</p>
                <p className="apply_coupon_btn">Apply</p>
              </span>
              <span className="coupon_lower">
                <p className="coupon_discount">Flat ₹50 OFF</p>
                <p className="coupon_expiry">Expire On : 10-12-2023</p>
              </span>
            </div>
            <div className="coupon_card">
              <span className="coupon_upper">
                <p className="coupon_code">XYZU</p>
                <p className="apply_coupon_btn">Apply</p>
              </span>
              <span className="coupon_lower">
                <p className="coupon_discount">Flat ₹50 OFF</p>
                <p className="coupon_expiry">Expire On : 10-12-2023</p>
              </span>
            </div>
            <div className="coupon_card">
              <span className="coupon_upper">
                <p className="coupon_code">XYZU</p>
                <p className="apply_coupon_btn">Apply</p>
              </span>
              <span className="coupon_lower">
                <p className="coupon_discount">Flat ₹50 OFF</p>
                <p className="coupon_expiry">Expire On : 10-12-2023</p>
              </span>
            </div>
          </div>
        </div>
        <div className="applyoffer_right_side">
          <h3>Oder Details</h3>
          <hr />
          <div className="order_detail">
            <img src={poster} alt="poster" />
            <span className="order_description">
              <p>Delhi Police Constable Recruitment 2023</p>
              <p>(Validity 12 Months)</p>
              <p>
                ₹2450 only <span>₹5990</span> <span>55% OFF</span>
              </p>
            </span>
            <div className="payable_amount">
              <h3>Payable Amount</h3>
              <div className="subtotal">
                <span className="subtotal_upper">
                  <div className="subtotal_left">
                    <p>Subtotal </p>
                    <p>Discount(Coupon WIN55)</p>
                  </div>

                  <div className="subtotal_right">
                    <p>₹ 5990</p>
                    <p>-₹ 3540</p>
                  </div>
                </span>
                <hr />
                <span className="subtotal_lower">
                  <p>To Pay</p>
                  <p>₹ 2450</p>
                </span>
              </div>
            </div>
            {/* <button className="">Continue</button> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default ApplyCoupon;
