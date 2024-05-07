import React, { useContext, useState } from "react";
import "./Campaign.css";
import Navbar from "../../components/Navbar/Navbar";
import Wrapper from "../../components/Wrapper/Wrapper";
import HeroSection from "./sections/heroSection/HeroSection";
import RegisterDemo from "./sections/registerDemo/RegisterDemo";
import ExploreProgram from "./sections/exploreProgram/ExploreProgram";
import AboutJNV from "./sections/aboutJNV/AboutJNV";
import ExamPattern_Year from "./sections/examPattern_year/ExamPattern_Year";
import ExamPattern_Class from "./sections/examPattern_class/ExamPattern_Class";
import Facilities from "./sections/facilities/Facilities";
import Footer from "./sections/footer/Footer";
import Faculties from "./components/faculties/Faculties";
import Stars from "./components/jnv_stars/Stars";
import Testimonials from "./components/testimonials/Testimonials";
import CampaignCTA from "../home/cta/CampaignCTA";

const Campaign = () => {
  return (
    <>
      <Navbar campaign={true} />
      <div className="campaign_wrapper">
        <Wrapper>
          <div>
            <HeroSection />


            <section className="course_cta">
              <div>

                <CampaignCTA from='campaign' />
              </div>
            </section>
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

            <div>
              <Faculties />
            </div>

            <div>
              <Stars />
            </div>

            <div>
              <Testimonials />
            </div>
          </div>
        </Wrapper>
      </div>
      <Footer />
    </>
  );
};

export default Campaign;
