import React from "react";
import "./CampaignPage2.css";
import Navbar from "../../../components/Navbar/Navbar";
import Wrapper from "../../../components/Wrapper/Wrapper";
import Footer from "../../campaign/sections/footer/Footer";
import HeroSection from "../components/herosection/HeroSection";
import Expertise from "../components/expertise/Expertise";
import OfferCourses from "../components/offeredCourses/OfferCourses";
import Faculties from "../components/faculties/Faculties";
import Facilities from "../components/facilities/Facilities";
import Stars from "../components/jnv_stars/Stars";
import Testimonials from "../components/testimonials/Testimonials";
import Vision from "../components/ourVision/Vision";
import Journey from "../components/journey/Journey";
import Asset from "../components/asset/Asset";
import UGC_Exam from "../components/UGC_exam/UGC_Exam";
import Eligibility from "./eligibility/Eligibility";
import Pattern from "./pattern/Pattern";
import Dates from "./dates/Dates";
import Prepare from "../components/prepare/Prepare";
import CampaignCTA from "../../home/cta/CampaignCTA";
import { Toaster } from "react-hot-toast";
import heroImg from "../../../assets/campaign/herosec2.png";

const CampaignPage2 = () => {
  return (
    <>
      <Toaster />
      <Navbar campaign={true} />
      <div className="campaign_wrapper">
        <div>
          <HeroSection imgSrc={heroImg} />
        </div>

        <section className="course_cta">
          <div>
            <CampaignCTA from="campaign" />
          </div>
        </section>

        <div style={{ background: "rgba(10, 75, 122, 0.04)" }}>
          <Expertise />
        </div>

        <div>
          <Wrapper>
            {" "}
            <OfferCourses source="campaign2" />
          </Wrapper>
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
          <Wrapper>{/* <Pattern /> */}</Wrapper>
        </div>

        <div>
          <Wrapper>
            <Dates />
          </Wrapper>
        </div>

        <div style={{ background: "rgba(10, 75, 122, 0.04)" }}>
          <Prepare />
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
