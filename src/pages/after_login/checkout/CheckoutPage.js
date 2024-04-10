import React from "react";
import "./CheckoutPage.css";
import { CiShoppingTag } from "react-icons/ci";

const CheckoutPage = () => {
  const payment_summary = [
    {
      amount: "1,999",
      discount: "200",
      payable_amount: "1,790",
    },
  ];

  return (
    <>
      <div className="checkout_wrapper">
        <p>
          {" "}
          Home {">"} Course Details {">"} Checkout
        </p>

        <div className="checkout_container">
          <div className="checkout_left">
            <div className="checkout_left_upper">
              <h1>Sainik Entrance Exam 2025 For Admission class 6th</h1>
              <p>1,999</p>
            </div>

            <div className="checkbox_container">
              <input type="checkbox" />
              <p>Apply Coins 30 Coins.</p>
            </div>
          </div>
          <div className="checkout_payment">
            {payment_summary.map((item, index) => (
              <div className="checkout_payment_box" key={index}>
                <h2>Payment Summary</h2>
                <p style={{ border: "1px solid #dfdfdf" }}></p>
                <div className="checkout_payment_lower">
                  <div className="checkout_product_amount">
                    <p>Product Amount</p>
                    <p>₹ {item.amount}</p>
                  </div>
                  <div className="checkout_product_discount">
                    <p>Discount</p>
                    <p>-₹ {item.discount}</p>
                  </div>
                  <div className="checkout_coupon_input">
                    <CiShoppingTag />
                    <input type="text" placeholder="Have Coupon Code?" />
                    <p>Apply</p>
                  </div>

                  <p style={{ border: "1px solid #dfdfdf" }}></p>
                  <div className="payable_amount">
                    <p>Payable Amount</p>
                    <p>₹ {item.payable_amount}</p>
                  </div>
                  <button className="checkout_btn">Proceed To Buy</button>

                  <div className="checkout_lower"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default CheckoutPage;
