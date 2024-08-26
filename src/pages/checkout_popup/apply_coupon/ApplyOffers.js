import React, { useContext, useEffect, useState } from "react";
import "./ApplyOffers.css";
import poster from "../../../assets/poster1.png";
import { CoursesData } from "../../../context/courses/Courses";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import toast, { Toaster } from "react-hot-toast";
// import { padding } from "@mui/system";

const ApplyCoupon = ({ coupon, selectedValidity, selectedCoupon, setSelectedCoupon, course, from }) => {


  const [couponReset, setCouponReset] = useState(true);
  const {
    // addToCart,
    // cart,
    // deleteProductFromCarts,
    verifyCouponResponse,
    // getCoupons,
    // coupon,
    // generateOrderId,
    // initiatePayment,
    verifyCoupon,
    // setPrice,
    // course?.amount,
    setEmiInstallment, emiInstallment,
    setVerifyCouponResponse
  } = useContext(CoursesData);
  // console.log('emi install', emiInstallment)
  // const { freePurchaseCourses, setEmiInstallment, emiInstallment } = useContext(CoursesData)
  useEffect(() => {
    setCouponReset(false);
    setVerifyCouponResponse('')
  }, [])

  const handleVerifyCouponCode = () => {
    let helper = [];
    setCouponReset(true);
    const data = {
      couponCode: couponCode,
      // link: item?.link,
      linkWith: course?.id,
      link: "batch",
    };
    if (couponCode !== "") {
      verifyCoupon(data);

    } else {
      toast.error("Enter Valid Coupon");
    }
  };
  const [couponCode, setCouponCode] = useState("");
  const handleCouponInput = (e) => {
    const value = e.target.value;

    setCouponCode(value.toUpperCase());
  };
  // console.log('emiInstall', emiInstallment)
  return (
    <>
      <Toaster />
      <div className="applyoffer_wrapper">
        {/* <div className="applyoffer_left_side"> */}
        {/* <div className="coupon_code"> */}
        {/* <input type="text" placeholder="Enter Coupon Code" /> */}
        {/* <p style={{ cursor: "pointer" }}>APPLY</p> */}
        {/* </div> */}
        {/* <p style={{ border: "1px solid #eeee" }}></p> */}
        {/* <h3>Available Offers</h3> */}
        {/* <div className="coupons"> */}
        {/* {coupon?.data?.map((item, index) => {

              let newdate = item?.expirationDate.split('T')[0]

              return < div className="coupon_card" key={index}>
                <span className="coupon_upper">
                  <p className="coupon_code">{item.couponCode}</p>
                  <p className="apply_coupon_btn" onClick={() => setSelectedCoupon({ name: item.couponCode, value: item.couponValue, type: item.couponType })}>Apply</p>
                </span>
                <p style={{ border: "1px dashed #999999" }}></p>
                <span className="coupon_lower">
                  <p className="coupon_discount">Flat {item?.couponValue} {item?.couponType == 'percentage' ? '%' : 'Rs'} OFF</p>
                  <p className="coupon_expiry">
                    <span style={{ fontWeight: "600" }}>Expire On :</span>{" "}
                    {newdate}
                  </p>
                </span>
              </div>
            })} */}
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

        {/* </div> */}
        {/* </div> */}
        <div className="applyoffer_right_side">
          <h3>Order Details</h3>

          <p style={{ border: "1px solid #eeee", marginTop: "5px" }}></p>
          <div className="order_detail">
            <div className="course_details_info">
              <img src={course?.banner} alt="poster" />
              <span className="order_description">
                <p>{course?.batchName}</p>
                <p className="validity">(Validity {selectedValidity?.month} Months)</p>
                <p className="payable_price">
                  ₹ {selectedValidity?.salePrice} only{" "}
                  <span style={{ color: "#D9D9D9", fontSize: "11px" }}>
                    {/* ₹  {course?.amount * (1 - course?.discount / 100)} */}
                    <del>₹  {selectedValidity?.regularPrice}</del>
                  </span>{" "}
                  <span style={{ color: "#4CAF50", fontSize: "11px" }}>
                    {(
                      ((selectedValidity?.regularPrice - selectedValidity?.salePrice) /
                        selectedValidity?.regularPrice) *
                      100
                    ).toFixed(0)}% OFF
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
                    {selectedCoupon?.name && <p className="discount_cuopan_name">
                      Discount(Coupon {selectedCoupon?.name})
                    </p>}
                  </div>

                  <div className="subtotal_right">
                    <p> &nbsp;₹  {from !== 'emi' ? selectedValidity?.salePrice : emiInstallment?.toFixed(1)} </p>
                    {selectedCoupon?.name && <p>-₹ {selectedCoupon?.value}</p>}
                  </div>
                </span>
                {from !== 'emi' && < p style={{ border: "1px solid #eeee" }}></p>}
                {/* <span className="subtotal_lower"> */}
                {from !== 'emi' && <div className="coupon_applied">
                  <LocalOfferIcon
                    fontSize="small"
                    sx={{ color: "#b042f5" }}
                  />
                  <input
                    type="text"
                    className="coupon_input"
                    placeholder="Have Coupon Code?"
                    value={couponCode}
                    onChange={handleCouponInput}
                  />
                  <span
                    className="coupon_input_select_button"
                    onClick={() => handleVerifyCouponCode()}
                  >
                    Apply
                  </span>
                </div>}
                {verifyCouponResponse?.status && couponReset && (
                  <div className="price_lower" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px', marginBottom: '5px', fontSize: '12px', paddingLeft: '5px', paddingRight: '5px' }}>
                    <p>
                      EXTRA{" "}
                      {verifyCouponResponse?.data?.couponType == "percentage"
                        ? `${verifyCouponResponse?.data?.couponValue}%`
                        : `₹${verifyCouponResponse?.data?.couponValue}`}{" "}
                      OFF APPLIED
                    </p>
                    <p style={{ color: "green " }}>
                      - ₹{" "}
                      {verifyCouponResponse?.data?.couponType == "percentage"
                        ? (selectedValidity?.salePrice *
                          verifyCouponResponse?.data?.couponValue) /
                        100
                        : verifyCouponResponse?.data?.couponValue}
                    </p>
                  </div>
                )}
                {/* </span> */}
                <p style={{ border: "1px solid #eeee" }}></p>
                <span className="subtotal_lower">
                  <p>To Pay</p>
                  <p>₹
                    {from !== 'emi' ? (verifyCouponResponse?.status
                      ? verifyCouponResponse?.data?.couponType == "percentage"
                        ? (
                          selectedValidity?.salePrice -
                          (selectedValidity?.salePrice *
                            verifyCouponResponse?.data?.couponValue) /
                          100
                        ).toFixed(2)
                        : selectedValidity?.salePrice - verifyCouponResponse?.data?.couponValue
                      : selectedValidity?.salePrice) < 0
                      ? 0
                      : verifyCouponResponse?.status
                        ? verifyCouponResponse?.data?.couponType == "percentage"
                          ? (
                            selectedValidity?.salePrice -
                            (selectedValidity?.salePrice *
                              verifyCouponResponse?.data?.couponValue) /
                            100
                          ).toFixed(2)
                          : selectedValidity?.salePrice - verifyCouponResponse?.data?.couponValue
                        : selectedValidity?.salePrice : emiInstallment.toFixed(1)}
                  </p>
                </span>
              </div>
            </div>
            {/* <button className="">Continue</button> */}
          </div>
        </div>
      </div >
    </>
  );
};

export default ApplyCoupon;
