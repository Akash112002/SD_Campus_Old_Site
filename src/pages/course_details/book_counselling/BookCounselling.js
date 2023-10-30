import React from "react";
import "./BookCounselling.css";
import counselling from "../../../assets/counselling.png";
import { FiPhoneCall } from "react-icons/fi";

const BookCounselling = () => {
  return (
    <>
      <div className="book_counselling_wrapper">
        <div className="counselling_leftside">
          <h1>Book Free Counselling Session with Experts</h1>
          <p>Enter your mobile number and recieve a call from our expert</p>
          <div className="book_call">
            +91 <input type="text" placeholder="Mobile No." />
            <button>Book a Free Call</button>
            <p className="contact_call">
              <span>Or Contact</span>
              <span>
                <FiPhoneCall />
                1800 203 0577
              </span>
            </p>
          </div>
        </div>
        <div className="counselling_rightside">
          <img src={counselling} alt="counselling" />
        </div>
      </div>
    </>
  );
};

export default BookCounselling;
