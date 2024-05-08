import React from "react";
import "./Campaign3.css";
import Navbar from "../../../components/Navbar/Navbar";
import Wrapper from "../../../components/Wrapper/Wrapper";
import Footer from "../../campaign/sections/footer/Footer";
import HeroSection from "../components/herosection/HeroSection";
import Expertise from "../components/expertise/Expertise";
import OfferCourses from "../components/offeredCourses/OfferCourses";
import Faculties from "../components/faculties/Faculties";
import Facilities from "../components/facilities/Facilities";
import Vision from "../components/ourVision/Vision";
import Journey from "../components/journey/Journey";
import Asset from "../components/asset/Asset";
import UGC_Exam from "../components/UGC_exam/UGC_Exam";
import DelhiPolice from "./delhi_police/DelhiPolice";
import Salary from "./salary/Salary";
import SelectionProcess from "./selection_process/SelectionProcess";
import Prepare from "../components/prepare/Prepare";
import Stars from "../components/jnv_stars/Stars";
import Testimonials from "../components/testimonials/Testimonials";
import ExamPattern from "./delhi_exam_pattern/ExamPattern";
import DelhiPolice_Syllabus from "./delhi_police_syllabus/DelhiPolice_Syllabus";
import Tests from "./pe_mt_tests/Tests";
import CampaignCTA from "../../home/cta/CampaignCTA";
import { Toaster } from "react-hot-toast";
import hero2 from "../../../assets/campaign/hero2.png";

const Campaign3 = () => {
  return (
    <>
      <Toaster />
      <Navbar campaign={true} />
      <div className="campaign_wrapper">
        <div>
          <HeroSection imgSrc={hero2} />
        </div>

        <div style={{ background: "rgba(10, 75, 122, 0.04)" }}>
          <Expertise />
        </div>

        <section className="course_cta">
          <div>
            <CampaignCTA from="campaign" />
          </div>
        </section>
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
          <Facilities />
        </div>

        <div style={{ background: "rgba(133, 48, 125, 0.04)" }}>
          <Vision />
        </div>

        <div>
          <Journey />
        </div>

        <div>
          <Asset />
        </div>

        <div>
          <Wrapper>
            {" "}
            <UGC_Exam />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            {" "}
            <DelhiPolice />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            {" "}
            <Salary />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            {" "}
            <SelectionProcess />
          </Wrapper>
        </div>

        <div style={{ background: "rgba(10, 75, 122, 0.04)" }}>
          <Wrapper>
            {" "}
            <ExamPattern />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            {" "}
            <DelhiPolice_Syllabus />
          </Wrapper>
        </div>

        <div>
          <Wrapper>
            {" "}
            <Tests />
          </Wrapper>
        </div>

        <div style={{ background: "rgba(10, 75, 122, 0.04)" }}>
          {" "}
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

export default Campaign3;
