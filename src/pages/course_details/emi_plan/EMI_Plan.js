import React, { useContext, useEffect, useState } from "react";
import "./EMI_Plan.css";
import { HiOutlineCurrencyRupee } from "react-icons/hi";
import Switch from "@mui/material/Switch";
import { MdOutlineLocalOffer } from "react-icons/md";
import { useNavigate } from "react-router";
import { CoursesData } from "../../../context/courses/Courses";
import { FaHandHoldingHeart } from "react-icons/fa";
import { MdOutlineSecurity } from "react-icons/md";
import { MdOutlineCastForEducation } from "react-icons/md";
import toast, { Toaster } from "react-hot-toast";

const EMI_Plan = ({
  course,
  handleClickOpen,
  setFrom,
  handleClickScrollForCallback,
}) => {
  const label = { inputProps: { "aria-label": "Switch demo" } };

  const navigate = useNavigate();
  const {
    freePurchaseCourses,
    setEmiInstallment,
    emiInstallment,
    setSelectedPlan,
    selectedPlan,
    setTotalAmountOfInstallment,
  } = useContext(CoursesData);

  const pick_plan = [
    {
      title: "12 Months - JNV Entrance Exam 2025 For Admission class 6th",
      discountText: "Price drop ₹7143 + Extra discount ₹857",
      realPrice: "20000",
      discountedPrice: "16000",
    },
  ];

  // const [selectedPlan, setSelectedPlan] = useState(course?.data?.emiOptions[0]);
  // const [selectedPlan, setSelectedPlan] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  useEffect(() => { }, []);
  // console.log('Course Emi', course?.data?.emiOptions)
  return (
    <>
      <Toaster />
      <div className="emi_plan_wrapper">
        <div className="emi_plan_container">
          <div className="emi_plan_header">
            {" "}
            <h1>
              <span style={{ color: "#E4174F" }}>Best Plan</span> For Your
              Preparation
            </h1>
            {/* <div className="check_emi_plan">
              <div className="check_emi_left">
                <HiOutlineCurrencyRupee className="emiplan_icon" />
                <p>EMI Available</p>
              </div>
              <div className="check_emi_right">
                <p>View EMi Plans</p>
                <Switch {...label} />
              </div>
            </div> */}
          </div>

          <div className="emi_plan_lower">
            <div className="pick_plan">
              <h2>Please pick your plan</h2>
              <p style={{ border: "1px solid #dfdfdf", width: '100%' }}></p>


              <div className="pick_plan_container">
                {" "}
                {course?.data?.emiOptions?.sort((a, b) => (parseInt(a) > parseInt(b)) ? 1 : -1).map((item, index) => (
                  <div
                    className="pick_plan_box"
                    style={{
                      border:
                        selectedPlan == item
                          ? "2px solid #36CF68"
                          : "1px solid #d9d9d9",
                      background: selectedPlan == item ? "#E2FFEC" : "",
                    }}
                    key={index}
                    onClick={() => {
                      setSelectedIndex(index);
                      setSelectedPlan(item);
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "2rem",
                      }}
                    >
                      {" "}
                      <h3>
                        {item} Months - {course?.data?.batchName}
                      </h3>
                      <del>
                        <p className="emi_real_price">
                          ₹{course?.data?.discount}
                        </p>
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
                      <p className="discount_text">
                        Price Drop {course?.data?.discount}{" "}
                        {item == 1 || item == 2
                          ? `+ Extra Discount of ${item == 1 ? 2000 : 1000}`
                          : ""}{" "}
                      </p>
                      <p className="emi_dis_price" style={{ color: "#000" }}>
                        {" "}
                        ₹
                        {item == 1
                          ? course?.data?.discount - 2000
                          : item == 2
                            ? course?.data?.discount - 1000
                            : course?.data?.discount}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pick_plan_lower">
                <p>
                  Need mentor assistance?{" "}
                  <span
                    onClick={handleClickScrollForCallback}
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

                  <p>₹ {selectedPlan !== "" ? course?.data?.discount : 0}</p>
                </div>
                {/* {selectedPlan !== '' ? (selectedPlan == 1 || selectedPlan == 2) ? ( */}
                <div className="emi_discount">
                  <p style={{ color: "var(--textGray)" }}>Discount</p>
                  <p style={{ color: " green", fontWeight: "600" }}>
                    {" "}
                    {selectedPlan == 1
                      ? "-₹2000"
                      : selectedPlan == 2
                        ? "-₹1000"
                        : 0}
                  </p>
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
                  <p>
                    ₹
                    {selectedPlan !== ""
                      ? selectedPlan == 1
                        ? course?.data?.discount - 2000
                        : selectedPlan == 2
                          ? course?.data?.discount - 1000
                          : course?.data?.discount
                      : 0}
                  </p>
                </div>
                <div className="emi_total_amnt">
                  <p>1st installment</p>
                  <p>
                    ₹
                    {selectedPlan !== ""
                      ? selectedPlan == 1
                        ? course?.data?.discount - 2000
                        : selectedPlan == 2
                          ? ((course?.data?.discount - 2000) / 2).toFixed(0)
                          : (course?.data?.discount / selectedPlan).toFixed(0)
                      : 0}
                  </p>
                </div>
                <div className="emi_button">
                  <button
                    onClick={() => {
                      if (course?.data?.amount == 0) {
                        // freePurchaseCourses(course?.data?.id);
                        setTimeout(() => {
                          navigate("/my-courses");
                        }, 1500);
                      } else {
                        if (selectedPlan == "") {
                          toast.error("Please select a plan first");
                        } else {
                          let helper =
                            selectedPlan !== ""
                              ? selectedPlan == 1
                                ? course?.data?.discount - 2000
                                : selectedPlan == 2
                                  ? course?.data?.discount - 1000
                                  : course?.data?.discount
                              : 0;

                          console.log("helper", helper);
                          setTotalAmountOfInstallment(helper);
                          setFrom("emi");
                          handleClickOpen();
                          setEmiInstallment(
                            selectedPlan == 1
                              ? course?.data?.discount - 2000
                              : selectedPlan == 2
                                ? (course?.data?.discount - 2000) / 2
                                : course?.data?.discount / selectedPlan
                          );
                        }
                      }
                      // window.open("https://play.google.com/store/apps/details?id=com.sdcampus.app&hl=en&gl=US", "_blank");
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    {selectedPlan !== ""
                      ? `Buy ${selectedPlan !== "" ? selectedPlan : ""
                      } Months ${course?.data?.batchName}`
                      : "Select a plan..."}
                  </button>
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
