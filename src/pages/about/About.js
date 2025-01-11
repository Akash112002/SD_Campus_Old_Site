import React from "react";
import "./About.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Wrapper from "../../components/Wrapper/Wrapper";
import logo from "../../assets/logo.png";

const About = () => {
  return (
    <>
      <Navbar />

      <Wrapper>
        {" "}
        <div className="about_us_wrapper">
          <div className="about_left">
            <h1>ABOUT US</h1>
            <p>
              SD Campus aims at providing quality content to every child for
              free. Live classes, video lectures, test series, lecturewise
              notes, topicwise assignment with best questions, dynamic exercise
              and much more. Almost 90% content on this App is for free and will
              always be.
            </p>

            <p>
              {" "}
              The place where unshakeable dedication and academic achievement
              collide! Founded with the goal of revolutionising the educational
              experience, we are proud of our outstanding faculty and innovative
              approach to content that equips students to succeed in any exam.
            </p>
          </div>
          <div className="about_right">
            <img src={logo} alt="about" loading="lazy" />
            <h1>SD CAMPUS</h1>
          </div>
        </div>
      </Wrapper>

      <Footer />
    </>
  );
};

export default About;
