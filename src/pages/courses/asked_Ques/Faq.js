import React from "react";
import "./Faq.css";
import Accordian from "../../../components/Accordian/Accordian";

const Faq = () => {
  return (
    <>
      <div className="FAQ_wrapper" data-aos="fade-right">
        <h1>Frequently Asked Questions</h1>
        <div className="FAQ_accordion">
          <Accordian />
        </div>
      </div>
    </>
  );
};

export default Faq;
