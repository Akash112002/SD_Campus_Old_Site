import React from "react";
import "./CampaignPage2.css";
import Navbar from "../../components/Navbar/Navbar";
import Wrapper from "../../components/Wrapper/Wrapper";
import Footer from "../campaign/footer/Footer";
import HeroSection from "./herosection/HeroSection";
import Expertise from "./expertise/Expertise";
import OfferCourses from "./offeredCourses/OfferCourses";
import Faculties from "../campaign/faculties/Faculties";
import Facilities from "./facilities/Facilities";
import Stars from "../campaign/jnv_stars/Stars";
import Testimonials from "../campaign/testimonials/Testimonials";
import Vision from "./ourVision/Vision";
import Journey from "./journey/Journey";
import Asset from "./asset/Asset";
import UGC_Exam from "./UGC_exam/UGC_Exam";
import Eligibility from "./eligibility/Eligibility";
import Pattern from "./pattern/Pattern";
import Dates from "./dates/Dates";
import Prepare from "./prepare/Prepare";

const CampaignPage2 = () => {
  return (
    <>
      <Navbar campaign={true} />
      <div className="campaign_wrapper">
        <div>
          <HeroSection />
        </div>

        <div style={{ background: "rgba(10, 75, 122, 0.04)" }}>
          <Expertise />
        </div>

        <div>
          <OfferCourses />
        </div>

        <div>
          <Wrapper>
            {" "}
            <Faculties />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            {" "}
            <Facilities />
          </Wrapper>
        </div>

        <div style={{ background: "rgba(133, 48, 125, 0.04)" }}>
          <Vision />
        </div>

        <div>
          <Wrapper>
            {" "}
            <Journey />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            <Asset />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            <UGC_Exam />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            <Eligibility />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            <Pattern />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            <Dates />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            <Prepare />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            {" "}
            <Stars />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            {" "}
            <Testimonials />
          </Wrapper>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CampaignPage2;
