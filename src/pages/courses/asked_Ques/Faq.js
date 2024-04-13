import React from "react";
import "./Faq.css";
import Accordian from "../../../components/Accordian/Accordian";

const Faq = (data) => {
  return (
    <>
      <div className="FAQ_wrapper" data-aos="fade-right">
        <h1>Frequently Asked Questions</h1>
        <div className="FAQ_accordion">
          <Accordian data={data?.data} />
        </div>
      </div>
    </>
  );
};

export default Faq;
