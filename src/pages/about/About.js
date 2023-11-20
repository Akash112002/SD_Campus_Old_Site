import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Wrapper from "../../components/Wrapper/Wrapper";

const About = () => {
  return (
    <>
      <Navbar />
      <div className="about_us"></div>
      <Wrapper>
        {" "}
        <div className="about_us_wrapper">
          <div className="about_left">
            <h1>ABOUT US</h1>
            <p></p>
          </div>
          <div className="about_right"></div>
        </div>
      </Wrapper>

      <Footer />
    </>
  );
};

export default About;
