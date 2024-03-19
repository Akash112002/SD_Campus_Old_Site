import React from "react";
import "./Campaign.css";
import Navbar from "../../components/Navbar/Navbar";
import Wrapper from "../../components/Wrapper/Wrapper";
import Footer from "../../components/Footer/Footer";
import HeroSection from "./heroSection/HeroSection";
import RegisterDemo from "./registerDemo/RegisterDemo";
import ExploreProgram from "./exploreProgram/ExploreProgram";
import AboutJNV from "./aboutJNV/AboutJNV";
import ExamPattern_Year from "./examPattern_year/ExamPattern_Year";
import ExamPattern_Class from "./examPattern_class/ExamPattern_Class";
import Facilities from "./facilities/Facilities";

const Campaign = () => {
  return (
    <>
      <Navbar />
      <div className="campaign_wrapper">
        <Wrapper>
          <div>
            <HeroSection />

            <div>
              <RegisterDemo />
            </div>

            <div>
              <ExploreProgram />
            </div>

            <div>
              <AboutJNV />
            </div>

            <div>
              <ExamPattern_Year />
            </div>

            <div>
              <ExamPattern_Class />
            </div>

            <div>
              <Facilities />
            </div>
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default Campaign;
