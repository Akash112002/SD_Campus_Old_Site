import React from "react";
import "./FillDetails.css";

const FillDetails = () => {
  return (
    <>
      <div className="filldetails_wrapper">
        <div className="filldetails_leftside">
          <div className="yourdetails">
            <h3>Your Details</h3>
            <hr />
            <div>
              <label htmlFor="name">
                <input type="text" placeholder="Full Name" />
              </label>
              <label htmlFor="number">
                <input type="number" placeholder="Phone Number" />
              </label>
              <label htmlFor="email">
                <input type="email" placeholder="Email Id" />
              </label>
              <label htmlFor="name">
                <textarea type="text" placeholder="Adress" />
              </label>
            </div>
          </div>
        </div>
        <div className="filldetails_rightside">
          <h3>Oder Details</h3>
          <hr />
          <div className="order_detail">
            <img src="" alt="" />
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

export default FillDetails;
