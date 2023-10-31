import React from "react";
import "./Footer.css";
import Wrapper from "../Wrapper/Wrapper";
import { FaXTwitter } from "react-icons/fa6";
import { CgMail } from "react-icons/cg";
import { BsInstagram, BsYoutube } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { BiLogoTelegram } from "react-icons/bi";
import logo from "../../assets/logo.png";
import playstore from "../../assets/playstore.png";
import appstore from "../../assets/appstore.png";

const Footer = ({ display }) => {
  return (
    <>
      <footer style={{ display: display ? 'none' : '' }}>
        <Wrapper>
          <div className="footer_down">
            <div className="descrip">
              <img src={logo} alt="" />
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit ut
                aliquam, purus sit amet luctus venenatis, lectus magna fringilla
                urna, porttitor Lorem ipsum dolor sit amet.
              </p>
            </div>
            <div className="call_us">
              <h3>Call us for</h3>
              <p>Counseling: +91 xxxxxxxxxx</p>
              <p>Support: +91 xxxxxxxxxx</p>
              <p>(Mon to Sun 9:30AM to 6:30PM)</p>
              <p>Email: support@xyz.com</p>
            </div>

            <div className="company">
              <h3>COMPANY</h3>
              <p>Home</p>
              <p>About Us</p>
              <p>Contact Us</p>
              <p>Blog</p>
              <p>Carrer with Us</p>
              <p>Our Initiative</p>
              <p>Exam Info</p>
            </div>
            <div className="courses">
              <h3>COURSES</h3>
              <p>Bestselling Courses</p>
              <p>Just Launched</p>
              <p>SSC & Bank Exams</p>
            </div>

            <div className="other_courses">
              <h3>OTHER COURSES</h3>
              <p>UPSC Prelims Courses</p>
              <p>Judiciary Exams</p>
              <p>State PSC Courses</p>
            </div>
            <div className="policies">
              <h3>POLICIES</h3>
              <p>Terms & Conditions</p>
              <p>Return & Refund Policy</p>
              <p>Privacy Policy</p>
              <img src={playstore} alt="" width="100px" />

              <img src={appstore} alt="" width="100px" />
            </div>
          </div>
          <div className="upper_part">
            <div className="upper_left">
              <p>FOLLOW US</p>
              <div className="socials">
                <a
                  href="https://www.linkedin.com/in/devakashpandey/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedin className="linkedin" />
                </a>
                <a
                  href="https://www.linkedin.com/in/devakashpandey/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaXTwitter className="twitter" />
                </a>
                <a
                  href="https://www.linkedin.com/in/devakashpandey/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <CgMail className="mail" />
                </a>
                <a
                  href="https://www.linkedin.com/in/devakashpandey/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <BsInstagram className="instagram" />
                </a>
                <a
                  href="https://www.linkedin.com/in/devakashpandey/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <BsYoutube className="youtube" />
                </a>
                <a
                  href="https://www.linkedin.com/in/devakashpandey/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <BiLogoTelegram className="telegram" />
                </a>
              </div>
            </div>
            <div className="upper_right">
              <p>INSTANT SUPPORT</p>
              <FaWhatsappSquare className="whatsapp" />
              <p>Whatsapp</p>
            </div>
          </div>
        </Wrapper>
      </footer>
    </>
  );
};

export default Footer;
