import React from "react";
import { IoIosMail } from "react-icons/io";
import "./Contact.css";
import wpIcon from "../../../assets/wp.png";

const Contact = () => {
  return (
    <>
      <div className="contactus_wrapper">
        <h1>Feel free to message us at</h1>

        <div className="contact_box">
          <IoIosMail className="contact_mail_icon" />
          <h3>Mail us at </h3>
          <p style={{ borderBottom: "1px solid black" }}>
            {" "}
            info@sdcampus.co.in
          </p>
          <h3>Phone</h3>
          <p>+91-7428394519, +91-7428394520</p>
          <img src={wpIcon} alt="wpicon" />
          <h3>Whatsapp Us!</h3>
        </div>
      </div>
    </>
  );
};

export default Contact;
