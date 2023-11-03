import React from "react";
import "./ApplyOffers.css";
import poster from "../../../assets/poster1.png";

const ApplyCoupon = () => {
  return (
    <>
      <div className="applyoffer_wrapper">
        <div className="applyoffer_left_side">
          <div className="coupon_code">
            <input type="text" placeholder="Enter Coupon Code" />
            <p style={{ cursor: "pointer" }}>APPLY</p>
          </div>
          <p style={{ border: "1px solid #eeee" }}></p>
          <h3>Available Offers</h3>
          <div className="coupons">
            <div className="coupon_card">
              <span className="coupon_upper">
                <p className="coupon_code">XYZU</p>
                <p className="apply_coupon_btn">Apply</p>
              </span>
              <p style={{ border: "1px dashed #999999" }}></p>
              <span className="coupon_lower">
                <p className="coupon_discount">Flat ₹50 OFF</p>
                <p className="coupon_expiry">
                  <span style={{ fontWeight: "600" }}>Expire On :</span>{" "}
                  10-12-2023
                </p>
              </span>
            </div>
            {/* <div className="coupon_card">
              <span className="coupon_upper">
                <p className="coupon_code">XYZU</p>
                <p className="apply_coupon_btn">Apply</p>
              </span>
              <p style={{ border: "1px dashed #999999" }}></p>
              <span className="coupon_lower">
                <p className="coupon_discount">Flat ₹50 OFF</p>
                <p className="coupon_expiry">
                  <span style={{ fontWeight: "600" }}>Expire On :</span>{" "}
                  10-12-2023
                </p>
              </span>
            </div>
            <div className="coupon_card">
              <span className="coupon_upper">
                <p className="coupon_code">XYZU</p>
                <p className="apply_coupon_btn">Apply</p>
              </span>
              <p style={{ border: "1px dashed #999999" }}></p>
              <span className="coupon_lower">
                <p className="coupon_discount">Flat ₹50 OFF</p>
                <p className="coupon_expiry">
                  <span style={{ fontWeight: "600" }}>Expire On :</span>{" "}
                  10-12-2023
                </p>
              </span>
            </div> */}
            <div className="coupon_card">
              <span className="coupon_upper">
                <p className="coupon_code">XYZU</p>
                <p className="apply_coupon_btn">Apply</p>
              </span>
              <p style={{ border: "1px dashed #999999" }}></p>
              <span className="coupon_lower">
                <p className="coupon_discount">Flat ₹50 OFF</p>
                <p className="coupon_expiry">
                  <span style={{ fontWeight: "600" }}>Expire On :</span>{" "}
                  10-12-2023
                </p>
              </span>
            </div>
          </div>
        </div>
        <div className="applyoffer_right_side">
          <h3>Order Details</h3>

          <p style={{ border: "1px solid #eeee", marginTop: "5px" }}></p>
          <div className="order_detail">
            <div className="course_details_info">
              <img src={poster} alt="poster" />
              <span className="order_description">
                <p>SSC Foundation Mastery 2023</p>
                <p className="validity">(Validity 12 Months)</p>
                <p className="payable_price">
                  ₹2450 only{" "}
                  <span style={{ color: "#D9D9D9", fontSize: "11px" }}>
                    ₹5990
                  </span>{" "}
                  <span style={{ color: "#4CAF50", fontSize: "11px" }}>
                    55% OFF
                  </span>
                </p>
              </span>
            </div>
            <p style={{ border: "1px solid #eeee", marginTop: "5px" }}></p>
            <div className="payable_amount">
              <h3>Payable Amount</h3>
              <div className="subtotal">
                <span className="subtotal_upper">
                  <div className="subtotal_left">
                    <p>Subtotal </p>
                    <p className="discount_cuopan_name">
                      Discount(Coupon WIN55)
                    </p>
                  </div>

                  <div className="subtotal_right">
                    <p> &nbsp;₹ 5990</p>
                    <p>-₹ 3540</p>
                  </div>
                </span>
                <p style={{ border: "1px solid #eeee" }}></p>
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
