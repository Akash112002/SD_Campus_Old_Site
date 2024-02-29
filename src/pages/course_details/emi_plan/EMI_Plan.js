import React from "react";
import "./EMI_Plan.css";
import { HiOutlineCurrencyRupee } from "react-icons/hi";
import Switch from "@mui/material/Switch";
import { MdOutlineLocalOffer } from "react-icons/md";
import { FaHandHoldingHeart } from "react-icons/fa";
import { MdOutlineSecurity } from "react-icons/md";
import { MdOutlineCastForEducation } from "react-icons/md";

const EMI_Plan = () => {
  const label = { inputProps: { "aria-label": "Switch demo" } };

  const pick_plan = [
    {
      title: "12 Months - JNV Entrance Exam 2025 For Admission class 6th",
      discountText: "Price drop ₹7143 + Extra discount ₹857",
      realPrice: "20000",
      discountedPrice: "16000",
    },
    {
      title: "12 Months - JNV Entrance Exam 2025 For Admission class 6th",
      discountText: "Price drop ₹7143 + Extra discount ₹857",
      realPrice: "20000",
      discountedPrice: "16000",
    },
    {
      title: "6 Months - JNV Entrance Exam 2025 For Admission class 6th",
      discountText: "Price drop ₹7143 + Extra discount ₹857",
      realPrice: "20000",
      discountedPrice: "16000",
    },
    {
      title: "6 Months - JNV Entrance Exam 2025 For Admission class 6th",
      discountText: "Price drop ₹7143 + Extra discount ₹857",
      realPrice: "20000",
      discountedPrice: "16000",
    },
  ];
  return (
    <>
      <div className="emi_plan_wrapper">
        <div className="emi_plan_container">
          <div className="emi_plan_header">
            {" "}
            <h1>
              <span style={{ color: "#E4174F" }}>Best Plan</span> For Your
              Preparation
            </h1>
            <div className="check_emi_plan">
              <div className="check_emi_left">
                <HiOutlineCurrencyRupee className="emiplan_icon" />
                <p>EMI Available</p>
              </div>
              <div className="check_emi_right">
                <p>View EMi Plans</p>
                <Switch {...label} />
              </div>
            </div>
          </div>

          <div className="emi_plan_lower">
            <div className="pick_plan">
              <h2>Please pick your plan</h2>
              <p style={{ border: "1px solid #d9d9d9" }}></p>
              <div className="pick_plan_container">
                {" "}
                {pick_plan.map((item, index) => (
                  <div className="pick_plan_box" key={index}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "2rem",
                      }}
                    >
                      {" "}
                      <h3>{item.title}</h3>
                      <del>
                        <p className="emi_real_price">₹{item.realPrice}</p>
                      </del>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "2rem",
                      }}
                    >
                      {" "}
                      <p className="discount_text">{item.discountText}</p>
                      <p className="emi_dis_price" style={{ color: "#000" }}>
                        {" "}
                        ₹{item.discountedPrice}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pick_plan_lower">
                <p>
                  Need mentor assistance?{" "}
                  <span
                    style={{
                      color: "var(--secondaryColor)",
                      fontWeight: "600px",
                      cursor: "pointer",
                    }}
                  >
                    Request Callback
                  </span>
                </p>
              </div>
            </div>

            <div className="order_summary">
              <h2>Payment Summary</h2>
              <p style={{ border: "1px solid #d9d9d9" }}></p>
              <div className="summary_lower">
                <div className="product_amount">
                  <p style={{ color: "var(--textGray)" }}>Product Amount</p>

                  <p>₹ 1499</p>
                </div>

                <div className="emi_discount">
                  <p style={{ color: "var(--textGray)" }}>Discount</p>
                  <p style={{ color: " #1e7026" }}>- ₹200</p>
                </div>

                {/* <div className="emi_coupon">
                  <MdOutlineLocalOffer className="emi_coupon_icon" />
                  <input
                    type="text"
                    className="emi_coupon_input"
                    placeholder="Have Coupon Code?"
                  />
                  <span className="coupon_input_select_button">Apply</span>
                </div> */}
                <div className="emi_total_amnt">
                  <p>Total Amount</p>
                  <p>₹1499</p>
                </div>

                <div className="emi_button">
                  {" "}
                  <button>Buy 6 Months-SSC Super Pack</button>
                </div>

                <div className="payment_summary_footer_container">
                  {" "}
                  <div className="payment_summary_footer">
                    <div
                      style={{
                        borderRight: "1px solid #dfdfdf",
                        paddingRight: "10px",
                      }}
                    >
                      <FaHandHoldingHeart className="summary_footer_icon" />
                      <p>Trusted by 50K+ Students</p>
                    </div>
                    <div
                      style={{
                        borderRight: "1px solid #dfdfdf",
                        paddingRight: "10px",
                      }}
                    >
                      <MdOutlineSecurity className="summary_footer_icon" />
                      <p>Secure Payments</p>
                    </div>
                    <div>
                      <MdOutlineCastForEducation className="summary_footer_icon" />
                      <p>Affordable Educations</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EMI_Plan;
