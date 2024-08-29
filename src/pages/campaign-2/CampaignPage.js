import React from "react";
import "./CampaignPage.css";
import TopNav from "./components/TopNav/TopNav";
import Navbar from "../campaign-2/components/Navbar/Navbar";
import Header from "../campaign-2/components/Header/Header";
import TopEducators from "../../pages/home/topEducators/TopEducators";
import Wrapper from "../../components/Wrapper/Wrapper";
import ExamPrepration from "./components/ExamPrepration/ExamPrepration";
import CourseOffering from "./components/CourseOffering/CourseOffering";
import Footer from "../../components/Footer/Footer";
import Accordian from "../../components/Accordian/Accordian";
import NewAccordian from "../../components/Accordian/NewAccordian";
import Batches from "./components/Batches/Batches";
import Testimonials from "./components/Testimonials/Testimonials";

const CampaignPage = () => {
  return (
    <>
      <div>
        <TopNav />
        <Navbar />
        <Header />

        <ExamPrepration />

        <CourseOffering />

        <div style={{ background: "var(--campPrimary)", marginBottom: "2rem" }}>
          {" "}
          <Wrapper>
            {" "}
            <TopEducators from="campaign2" />
          </Wrapper>
        </div>
        <Batches />

        <Testimonials />
        <div>
          <Wrapper>
            <NewAccordian title="Have Any Questions?" />
          </Wrapper>{" "}
        </div>

        <Footer from="campaign2" />
      </div>
    </>
  );
};

export default CampaignPage;
