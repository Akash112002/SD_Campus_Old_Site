import React, { useState } from "react";
import "./Whatsapp.css";
import wpIcon from "../../assets/wpicon.png";
import closeIcon from "../../assets/closeicon.png";
import wpSupport from "../../assets/wpsupport.png";
import { MdOutlineRingVolume } from "react-icons/md";

const Whatsapp = () => {
  const [isOpen, setIsOpen] = useState(false);

  const togglePopup = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div className="wp-popup">
        {isOpen ? (
          <div className="popup">
            <div className="wp-popup-container">
              <div className="wp_popup_left">
                <h2>Have any question about the courses purchase</h2>
                <p>our expert can answer all your questions.</p>
              </div>
              <div className="wp_popup_right">
                <img src={wpSupport} alt="wp" />
              </div>
            </div>

            <button>Chat On Whatsapp</button>
            <p className="call-on-wp">
              Or Call us <MdOutlineRingVolume /> +91 7428394520
            </p>
            <div className="floating-icon">
              <img onClick={togglePopup} src={closeIcon} alt="wp_icon" />
            </div>
          </div>
        ) : (
          <div className="floating-icon">
            <img onClick={togglePopup} src={wpIcon} alt="wp_icon" />
          </div>
        )}
      </div>
    </>
  );
};

export default Whatsapp;
