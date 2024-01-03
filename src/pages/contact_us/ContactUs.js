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
import MyMapComponent from "./Map";
import MapContainer from "./Map";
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
                    {/* <MapContainer /> */}
                    <img src={icon1} alt="detailLogo" />
                  </div>

                  <p>Mail & Website</p>
                </div>
                <div className="left_contact_detail">
                  <p>
                    <span className="primary_color">Email: </span>
                    <a href="mailto:contact@sdempire.co.in">contact@sdempire.co.in</a>
                  </p>
                  <p>
                    <span className="primary_color">Phone No: </span> <a href="tel: 7428394519"> 7428394519</a>
                  </p>
                  <p>
                    <span className="primary_color">Website: </span>
                    <a href="https://www.sdcampus.com">www.sdcampus.com</a>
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
