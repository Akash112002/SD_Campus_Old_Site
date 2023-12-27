import React from "react";
import "./Footer.css";
import Wrapper from "../Wrapper/Wrapper";
import { FaXTwitter } from "react-icons/fa6";
import { BsInstagram, BsYoutube } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";

import logo from "../../assets/logo_store.png";
import playstore from "../../assets/playstore.png";
import appstore from "../../assets/appstore.png";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <footer>
        <Wrapper>
          <div className="footer_down">
            <div className="descrip">
              <img src={logo} alt="logo" />
              <p>
                Welcome to Student Dream Campus, the place where unshakeable
                dedication and academic achievement collide! Founded with the
                goal of revolutionising the educational experience, we are proud
                of our outstanding faculty and innovative approach to content
                that equips students to succeed in any exam.
              </p>
            </div>
            <div className="call_us">
              <h3>Call us for</h3>
              <p>Counseling: +91 7428394519</p>
              <p>Support: +91 7428394519</p>
              <p>(Mon to Sun 9:30AM to 6:30PM)</p>
              <p>Email: contact@sdempire.co.in</p>
            </div>

            <div className="company">
              <h3>COMPANY</h3>
              <NavLink to="/">
                <p>Home</p>
              </NavLink>
              <NavLink to="/about">
                <p>About Us</p>
              </NavLink>
              <NavLink to="/contact_us">
                <p>Contact Us</p>
              </NavLink>
              <NavLink to="/exams">
                <p>Blog</p>
              </NavLink>
              <NavLink to="/carrier_with_us">
                <p>Carrer with Us</p>
              </NavLink>
              <NavLink to="/our_initiative">
                <p>Our Initiative</p>
              </NavLink>
              <NavLink to="/exam_info">
                <p>Exam Info</p>
              </NavLink>
            </div>
            <div className="courses">
              <h3>COURSES</h3>
              <NavLink to="/bestselling_courses">
                <p>Bestselling Courses</p>
              </NavLink>
              <NavLink to="/just_launched">
                <p>Just Launched</p>
              </NavLink>
              <NavLink to="/ssc_bank_exams">
                <p>SSC & Bank Exams</p>
              </NavLink>
            </div>

            <div className="other_courses">
              <h3>OTHER COURSES</h3>
              <NavLink to="/UPSE_perlims_exams">
                <p>UPSC Prelims Courses</p>
              </NavLink>
              <NavLink to="/judiciary_exam">
                <p>Judiciary Exams</p>
              </NavLink>
              <NavLink to="/state_PSC_courses">
                <p>State PSC Courses</p>
              </NavLink>
            </div>
            <div className="policies">
              <h3>POLICIES</h3>
              <NavLink to="/terms_&_conditions">
                <p>Terms & Conditions</p>
              </NavLink>
              <NavLink to="/return_refund_policy">
                <p>Return & Refund Policy</p>
              </NavLink>

              <NavLink to="/privacy_policy">
                <p>Privacy Policy</p>
              </NavLink>

              <NavLink
                to="https://play.google.com/store/apps/details?id=com.sdcampus.app&pcampaignid=web_share"
                target="_blank"
              >
                <img
                  src={playstore}
                  alt="playstore"
                  width="100px"
                  style={{ cursor: "pointer" }}
                />
              </NavLink>

              {/* <img
                src={appstore}
                alt="appstore"
                width="100px"
                style={{ cursor: "pointer" }}
              /> */}
            </div>
          </div>
          <div className="upper_part">
            <div className="upper_left">
              <p>FOLLOW US</p>
              <div className="socials">
                <a
                  href="https://www.linkedin.com/company/sd-campus/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedin className="linkedin" />
                </a>
                <a
                  href="https://twitter.com/SdCampus?t=954CVu6lwAprPboG5ca6dw&s=09"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaXTwitter className="twitter" />
                </a>
                {/* <a
                  href="https://www.linkedin.com/in/devakashpandey/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <CgMail className="mail" />
                </a> */}
                <a
                  href="https://www.instagram.com/sd_campus/?igshid=MzRlODBiNWFlZA%3D%3D"
                  target="_blank"
                  rel="noreferrer"
                >
                  <BsInstagram className="instagram" />
                </a>
                <a
                  href="https://www.youtube.com/@teachingexamssdcampus"
                  target="_blank"
                  rel="noreferrer"
                >
                  <BsYoutube className="youtube" />
                </a>
                <a
                  href="https://www.facebook.com/sdcampus1?mibextid=b06tZ0"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaFacebookF className="facebook" />
                </a>
              </div>
            </div>
            <div className="upper_right">
              <p>INSTANT SUPPORT</p>
              <FaWhatsappSquare className="whatsapp" />
              <NavLink to="https://api.whatsapp.com/send/?phone=7428394519&text&type=phone_number&app_absent=0">
                <p style={{ cursor: "pointer" }}>Whatsapp</p>
              </NavLink>
            </div>
          </div>
        </Wrapper>
      </footer>
    </>
  );
};

export default Footer;
