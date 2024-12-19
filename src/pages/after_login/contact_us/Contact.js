import React, { useContext } from "react";
import { IoIosMail } from "react-icons/io";
import "./Contact.css";
import wpIcon from "../../../assets/wp.png";

import SideBar from "../../../components/Sidebar/SideBar";
import NavBar from "../NavBar/NavBar";
import { CoursesData } from "../../../context/courses/Courses";
import { HeadProvider, Title } from "react-head";

const Contact = () => {
  const { isSidebarExpanded } = useContext(CoursesData);
  return (
    <>
      <HeadProvider>
        <Title>Contact Us - SD Campus </Title>
      </HeadProvider>
      <NavBar from="after-login" width={isSidebarExpanded ? 250 : 93} />
      <div>
        {" "}
        <SideBar />
        <div
          className={
            isSidebarExpanded
              ? "after-login-mid open-sidebar"
              : "after-login-mid closed-sidebar"
          }
          style={{ marginLeft: isSidebarExpanded ? "250px" : "100px" }}
        >
          <div className="contactus_wrapper">
            <h1 data-aos="fade-left">Feel Free To Message US At</h1>

            <div className="contact_box" data-aos="fade-left">
              <IoIosMail className="contact_mail_icon" />
              <h3>Mail us at </h3>
              <p style={{ borderBottom: "1px solid black" }}>
                {" "}
                support@sdcampus.co.in
              </p>
              <h3>Phone</h3>
              <p>+91-7428394519, +91-7428186291</p>
              <img src={wpIcon} alt="wpicon" />
              <h3>Whatsapp Us!</h3>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
