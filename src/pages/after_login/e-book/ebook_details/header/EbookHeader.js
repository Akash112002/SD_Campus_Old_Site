import React, { useState } from "react";
import "./EbookHeader.css";
import { FaArrowLeftLong } from "react-icons/fa6";
import { IoShareSocialOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CancelIcon from "@mui/icons-material/Cancel";
import { FaFacebookSquare } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { FaWhatsappSquare } from "react-icons/fa";
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
} from "react-share";

const EbookHeader = () => {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const openPopup = () => {
    setOpen(!open);
  };

  return (
    <>
      <div className="ebook_header_wrapper">
        <div className="ebook_header_container">
          <div className="ebook_header_left">
            {" "}
            <FaArrowLeftLong
              className="ebook-header-icon"
              onClick={() => navigate(-1)}
            />
            <h1>SHAKTI Batch for Sainik School E-books English</h1>
          </div>

          <IoShareSocialOutline
            className="ebook-header-icon"
            onClick={openPopup}
          />
          {open && <div className="share-pop-container"></div>}
        </div>
      </div>
    </>
  );
};

export default EbookHeader;
