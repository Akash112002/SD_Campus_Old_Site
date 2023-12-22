import React from "react";
import "./Contact.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Wrapper from "../../components/Wrapper/Wrapper";
import poster1 from "../../assets/contactPoster.png";
import map from "../../assets/map.png";
import BookCounselling from "../course_details/book_counselling/BookCounselling";
import Faq from "../courses/asked_Ques/Faq";
import icon1 from "../../assets/icon1.png";
import icon2 from "../../assets/icon2.png";

const ContactUs = () => {
  return (
    <>
      <Navbar />
      <div className="contact_us">
        <img src={poster1} alt="contactBanner" className="contactBanner" />
        <Wrapper>
          <div className="contact_us_wrapper">
            <img src={map} alt="map" />

            <div className="contact_detail">
              <div className="contact_detail_left">
                <div className="contact_detail_title">
                  <div className="detail_logo">
                    {" "}
                    <img src={icon1} alt="detailLogo" />
                  </div>

                  <p>Mail & Website</p>
                </div>
                <div className="left_contact_detail">
                  <p>
                    <span className="primary_color">Email:-</span>Email:-
                    contact@sdempire.co.in
                  </p>
                  <p>
                    <span className="primary_color">Phone No:-</span> 7428394519
                  </p>
                  <p>
                    <span className="primary_color">Website:-</span>{" "}
                    www.sdcampus.com
                  </p>
                </div>
              </div>
              <div className="contact_detail_right">
                <div className="contact_detail_title">
                  <div className="location_logo">
                    <img src={icon2} alt="detailLogo" />
                  </div>

                  <p>Address</p>
                </div>
                <p>
                  640/A, Kamla Quarter Near Santosh Hospital,Bhatiya Mod, Grand
                  Trunk Rd, Ghaziabad, Uttar Pradesh 201001
                </p>
              </div>
            </div>
            <div>
              <BookCounselling />
            </div>

            <div className="contact_faq">
              <Faq />
            </div>
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default ContactUs;
