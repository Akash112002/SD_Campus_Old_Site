import React, { useState, useEffect } from "react";
import "./DiscountBanner.css";
import CheckoutPopup from "../../checkout_popup/CheckoutPopup";

const DiscountBanner = ({ course, payModal, setOpen, open, from, emiInstallment, selectedValidity }) => {
  const [isFixed, setIsFixed] = useState(false);

  // console.log('IN DISCOUNT ', emiInstallment)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const threshold = 350;

      setIsFixed(scrollPosition > threshold);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div
      // className={`discount_wrapper ${isFixed ? "bannerfixed" : ""}`}
      // data-aos="fade-right"
      >
        {/* <div className="discount_left">
          <h1>{course?.batchName}</h1>
          <h2>
            {course && course.amount > 0 ? (
              <>
                ₹{course.discount}
                <span className="old_price">
                  <del>₹{course.amount}</del>
                </span>
                <span className="saved_amount">
                  (Saved ₹{course.amount - course.discount})
                </span>
              </>
            ) : (
              <span style={{ color: "green" }}>Free</span>
            )}
          </h2>

        </div> */}
        <div className="discount_right">
          <CheckoutPopup course={course} selectedValidity={selectedValidity} payModal={payModal} setOpen={setOpen} open={open} from={from} emiInstallment={emiInstallment} />
        </div>
      </div>
    </>
  );
};

export default DiscountBanner;
