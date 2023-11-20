import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Wrapper from "../../components/Wrapper/Wrapper";

const ContactUs = () => {
  return (
    <>
      <Navbar />
      <div className="contant_us">
        <Wrapper>
          {" "}
          <div className="contact_us_wrapper">
            <h1>CONTACT US</h1>
            <p></p>
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default ContactUs;
