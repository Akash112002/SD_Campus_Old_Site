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
import emiPic1 from "../../../assets/emiPic1.png";

const EMI_Plan = ({
  course,
  handleClickOpen,
  setFrom,
  handleClickScrollForCallback,
}) => {
  const label = { inputProps: { "aria-label": "Switch demo" } };

  const { verifyCoupon, verifyCouponResponse, setVerifyCouponResponse } = useContext(CoursesData)


  console.log('verifyCoiupon', verifyCouponResponse)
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
      month: "12 Months",
      discount: "40%",
      emiAmount: "5000",
      totalAmount: "24999",
    },

    {
      month: "6 Months",
      discount: "40%",
      emiAmount: "5000",
      totalAmount: "24999",
    },
    {
      month: "3 Months",
      discount: "40%",
      emiAmount: "5000",
      totalAmount: "24999",
    },
  ];

  // const [selectedPlan, setSelectedPlan] = useState(course?.data?.emiOptions[0]);
  // const [selectedPlan, setSelectedPlan] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emiSelected, setEmiSelected] = useState(false);
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  useEffect(() => { }, []);

  const handleVerifyCoupon = () => {
    const data = {
      couponCode: couponCode,
      // link: item?.link,
      linkWith: course?.data?.id,
      link: "batch_emi",
    };

    if (couponCode !== '') {

      verifyCoupon(data)
    }
    else {
      toast.error('Enter Coupon Code...')
    }
  }
  // useEffect(()=>)
  // console.log('Course Emi', couponCode)
  return (
    <>
      <Toaster />
      <div className="emi_plan_wrapper">
        <div className="emi_plan_container">
          <div className="emi_plan_header">
            {" "}
            <h1>
              <span style={{ color: "#E4174F" }}>Best Plan</span> For Your
              Sainik Preparation
            </h1>
          </div>

          <div className="emi_plan_lower">
            {/* <div className="pick_plan">
              <h2>Choose your plan</h2>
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
                        ₹{(course?.data.amount - course?.data?.discount)}{" "} OFF
                        {item == 1 || item == 2
                          ? `+ Extra save ₹${item == 1 ? 2000 : 1000}`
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
                  Need help?{" "}
                  <span
                    onClick={handleClickScrollForCallback}
                    style={{
                      color: "var(--secondaryColor)",
                      fontWeight: "600px",
                      cursor: "pointer",
                    }}
                  >
                    Request to callback
                  </span>
                </p>
              </div>
            </div> */}

            {/* {emiSelected ? (
              <div className="order_summary">
                <h2>Payment Summary</h2>
                <p style={{ border: "1px solid #d9d9d9" }}></p>
                <div className="summary_lower">
                  <div className="product_amount">
                    <p style={{ color: "var(--textGray)" }}>Batch Price</p>

                    <p>₹ {selectedPlan !== "" ? course?.data?.discount : 0}</p>
                  </div> */}



            {/* <div className="emi_total_amnt">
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
                  </div> */}
            {/* <div className="emi_total_amnt">
                    <p>1st installment</p>
                    <p>
                      ₹  {couponApplied ? selectedPlan == 1 ? (course?.data?.discount - 2000) / selectedPlan : selectedPlan == 2 ? (course?.data?.discount - 1000) / selectedPlan : `${course?.data?.discount / selectedPlan}` : ` ${course?.data?.discount / selectedPlan}`} */}
            {/* ₹ {course?.data?.discount / selectedPlan} */}
            {/* {selectedPlan !== ""
                        ? selectedPlan == 1
                          ? course?.data?.discount - 2000
                          : selectedPlan == 2
                            ? ((course?.data?.discount - 2000) / 2).toFixed(0)
                            : (course?.data?.discount / selectedPlan).toFixed(0)
                        : 0} */}


            {/* </p> */}
            {/* </div>
                  <div className="emi_discount">
                    <p style={{ color: "var(--textGray)" }}>Discount</p>
                    <p style={{ color: " green", fontWeight: "600" }}> */}
            {" "}
            {/* {selectedPlan == 1
                        ? "-₹ 2000"
                        : selectedPlan == 2
                          ? "-₹1000"
                          : 0} */}

            {/* {couponApplied ? selectedPlan == 1 ? '₹ 2000' : selectedPlan == 2 ? '₹ 1000' : '' : '₹ 0'}
                    </p>
                  </div>

                  <div className="emi_coupon">
                    <MdOutlineLocalOffer className="emi_coupon_icon" />
                    <input
                      type="text"
                      className="emi_coupon_input"
                      placeholder="Have Coupon Code?"
                    />
                    <span className="coupon_input_select_button" onClick={() => { setCouponApplied(true) }}>Apply</span>
                  </div>
                  <div className="emi_button">
                    <button
                      onClick={() => {
                        if (course?.data?.amount == 0) {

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
                        <p>Affordable Education</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            ) : (<div className="emi_plan_lower_left">
              <img src={emiPic1} alt="emipic" />
              <h2>Interactive Live Classes</h2>
              <p>
                Live Chat with the teacher, engage in discussion and Ask’s
                Doubts - all during a class.
              </p>
            </div>)} */}

            <div className="emi_plan_lower_left">
              <img src={emiPic1} alt="emipic" />
              <h2>Interactive Live Classes</h2>
              <p>
                Live Chat with the teacher, engage in discussion and Ask’s
                Doubts - all during a class.
              </p>
            </div>

            {/* <div className="order_summary">
              <h2>Payment Summary</h2>
              <p style={{ border: "1px solid #d9d9d9" }}></p>
              <div className="summary_lower">
                <div className="product_amount">
                  <p style={{ color: "var(--textGray)" }}>Batch Price</p>

                  <p>₹ {selectedPlan !== "" ? course?.data?.discount : 0}</p>
                </div>
           
                <div className="emi_discount">
                  <p style={{ color: "var(--textGray)" }}>Discount</p>
                  <p style={{ color: " green", fontWeight: "600" }}>
                    {" "}
                    {selectedPlan == 1
                      ? "-₹ 2000"
                      : selectedPlan == 2
                      ? "-₹1000"
                      : 0}
                  </p>
                </div>
             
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
                      <p>Affordable Education</p>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}

            <div className="emi_plan_lower_right">
              <div className="check_emi_plan" style={{ height: '40px' }}>
                <div className="check_emi_left">
                  <HiOutlineCurrencyRupee className="emiplan_icon" />
                  <p>EMI Available</p>
                </div>
                {/* <div className="check_emi_right">
                  <p>View EMi Plans</p>
                  <Switch {...label} />
                </div> */}
              </div>

              <div className="pick_plan_wrapper">
                <div className="pick_plan_container">
                  {course?.data?.emiOptions?.sort((a, b) => (parseInt(a) > parseInt(b)) ? 1 : -1).map((item, index) => (
                    <div key={index} className="emi_plan_box" style={{

                      cursor: 'pointer',
                      border:
                        selectedPlan == item
                          ? "2px solid #36CF68"
                          : "1px solid #d9d9d9",
                      background: selectedPlan == item ? "#E2FFEC" : "",
                    }}

                      onClick={() => {
                        setCouponApplied(false)
                        setSelectedIndex(index);
                        setSelectedPlan(item);
                        setEmiSelected(true)
                      }}>
                      <div className="emi_pan_box_upper">
                        <p className="emi_month">{item} Months - {course?.data?.batchName}</p>
                        <p className="emi_discount" style={{ color: 'green' }}> {item == 1 ? 'SAVE ₹2000' : item == 2 ? 'SAVE ₹1000' : ''}</p>
                      </div>
                      <div className="emi_pan_box_lower">
                        <p className="emi_amount">₹{(course?.data?.discount / item).toFixed(1)}/mo</p>
                        <p className="plan_total_amount">
                          TOTAL ₹{course?.data?.discount}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {emiSelected && <div className="emi_coupon" >
                  {(selectedPlan == 1 || selectedPlan == 2) && <><MdOutlineLocalOffer className="emi_coupon_icon" />
                    <input
                      type="text"
                      className="emi_coupon_input"
                      placeholder="Have Coupon Code?"
                      onChange={(e) => { setCouponCode(e.target.value) }}
                    />
                    <span className="coupon_input_select_button" onClick={() => {
                      setCouponApplied(true)
                      handleVerifyCoupon()
                    }}>Apply</span>
                  </>}
                  <button className="enroll_emi_button"
                    onClick={() => {
                      if (course?.data?.amount == 0) {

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
                            couponApplied ? verifyCouponResponse?.status ? selectedPlan == 1
                              ? course?.data?.discount - 2000
                              : selectedPlan == 2
                                ? (course?.data?.discount - 1000) / 2
                                : course?.data?.discount / selectedPlan : course?.data?.discount / selectedPlan : course?.data?.discount / selectedPlan
                          );

                        }
                      }

                    }}
                  >Enroll Now..</button>
                </div>}
              </div>
            </div>
          </div>
        </div>
      </div >
    </>
  );
};

export default EMI_Plan;
