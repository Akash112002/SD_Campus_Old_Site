import React, { useState } from 'react';
import "./Whatsapp.css";
import wpIcon from "../../assets/newwpicon.png";

const Whatsapp = () => {

  const [isOpen, setIsOpen] = useState(false);

  const togglePopup = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
     <div>
      {isOpen ? (
        <div className="popup">
          <p>This is a popup!</p>
          <button onClick={togglePopup}>Close</button>
        </div>
      ) : (
        <button onClick={togglePopup}>Open Popup</button>
      )}
    </div>
      <div className="floating-icon">
  
          <img src={wpIcon} alt="wp_icon" />
    
      </div>
    </>
  );
};

export default Whatsapp;
