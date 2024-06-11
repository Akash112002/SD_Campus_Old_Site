import React from "react";
import "./EbookHeader.css";
import { FaArrowLeftLong } from "react-icons/fa6";
import { IoShareSocialOutline } from "react-icons/io5";

const EbookHeader = () => {
  return (
    <>
      <div className="ebook_header_wrapper">
        <div className="ebook_header_container">
          <div className="ebook_header_left">
            {" "}
            <FaArrowLeftLong className="ebook-header-icon" />
            <h1>SHAKTI Batch for Sainik School E-books English</h1>
          </div>

          <IoShareSocialOutline className="ebook-header-icon" />
        </div>
      </div>
    </>
  );
};

export default EbookHeader;
