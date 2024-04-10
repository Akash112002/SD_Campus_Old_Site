import React, { useEffect, useState } from "react";
import "./CheckoutPage.css";
import { CiShoppingTag } from "react-icons/ci";
import { useContext } from "react"
import SideBar from "../../../components/Sidebar/SideBar";
import NavBar from "../NavBar/NavBar";
import { CoursesData } from "../../../context/courses/Courses";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

const CheckoutPage = () => {
  const payment_summary = [
    {
      amount: "1,999",
      discount: "200",
      payable_amount: "1,790",
    },
  ];
  let from = 'learning'


  //context data
  const {
    verifyCouponResponse,
    initiatePayment, freePurchaseCourses, emiInstallment,
    selectedPlan, totalAmountOfInstallment, getBatchDetailsById, course, verifyCoupon } = useContext(CoursesData);

  const navigate = useNavigate()


  //batch slug from params
  const { batchSlug } = useParams();
  useEffect(() => {

    //batch information
    getBatchDetailsById(batchSlug)
  }, [])


  console.log('DISCOUNT=>', course)
  const makePayment = () => {

    let amount
    if (from !== 'emi') {


      if (verifyCouponResponse?.status) {
        amount = verifyCouponResponse?.data?.couponType == 'percentage' ? parseFloat(course?.data?.discount) - parseFloat(course?.data?.discount * (verifyCouponResponse?.data?.couponValue / 100)) : parseFloat(course?.data?.discount - verifyCouponResponse?.data?.couponValue)

      }
      else {
        amount = parseFloat(course?.data?.discount)
      }
    }
    else {
      // console.log('came in setting emi', emiInstallment)
      amount = emiInstallment
    }


    let CouponId = verifyCouponResponse?.status ? verifyCouponResponse?.data?.id : null


    const dataForGenerate = {
      batchId: course?.data?.id,
      totalAmount: amount?.toFixed(2),
      isEmi: from !== 'emi' ? false : true,
      noOfInstallments: from !== 'emi' ? '' : selectedPlan,
      eachInstallmentAmount: from !== 'emi' ? '' : emiInstallment,
      fullAmount: from !== 'emi' ? '' : totalAmountOfInstallment,
      utm_campaign: '',
      utm_medium: '',
      utm_source: '',
      // totalAmount: 1.1,
      couponId: CouponId,
    };

    console.log('Data For Genn', dataForGenerate)

    if (amount !== 0) {
      initiatePayment(dataForGenerate);
    }
    else {
      freePurchaseCourses(course?.id)
      setTimeout(() => {
        navigate('/my-courses')
      }, 1500)
    }

  }


  //coupon

  const [couponReset, setCouponReset] = useState(true);
  const handleVerifyCouponCode = () => {
    console.log('Came', couponCode)
    let helper = [];
    setCouponReset(true);
    const data = {
      couponCode: couponCode,
      // link: item?.link,
      linkWith: course?.data?.id,
      link: "batch",
    };
    if (couponCode !== "") {
      console.log('here')
      verifyCoupon(data);

    } else {
      toast.error("Enter Valid Coupon");
    }
  };
  const [couponCode, setCouponCode] = useState("");
  const handleCouponInput = (e) => {
    setCouponCode(e.target.value);
  };

  const { setSidebarExpanded, isSidebarExpanded } = useContext(CoursesData)

  return (
    <>
      <>
        <div className="after_login_wrapper">{/* <MyDrawer /> */}</div>
        <NavBar />

        {/* <MyCourses from='after-login' /> */}
        <div>
          {" "}
          <SideBar />
          <div className="after-login-mid" style={{ marginLeft: isSidebarExpanded ? '270px' : '100px' }}>   <div className="checkout_wrapper">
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
                        <input type="text" placeholder="Have Coupon Code?" onChange={handleCouponInput} />
                        <p onClick={handleVerifyCouponCode}>Apply</p>
                      </div>

                      <p style={{ border: "1px solid #dfdfdf" }}></p>
                      <div className="payable_amount">
                        <p>Payable Amount</p>
                        <p>₹ {item.payable_amount}</p>
                      </div>
                      <button className="checkout_btn" onClick={() => makePayment()}>Proceed To Buy</button>

                      <div className="checkout_lower"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div></div>
        </div>


      </>
    </>
  );
};

export default CheckoutPage;
