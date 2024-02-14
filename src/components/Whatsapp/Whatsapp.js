import React from "react";
import "./Whatsapp.css";
import { FaWhatsappSquare } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Whatsapp = () => {
  return (
    <>
      <div className="floating-icon">
        <NavLink to="https://api.whatsapp.com/send/?phone=7428394519&text&type=phone_number&app_absent=0">
          {" "}
          <FaWhatsappSquare />
        </NavLink>
      </div>
    </>
  );
};

export default Whatsapp;
