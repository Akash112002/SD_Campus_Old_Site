import React from "react";
import TopNav from "../components/TopNav/TopNav";
import Navbar from "../components/Navbar/Navbar";
import Header from "../components/Header/Header";
import ExamPrepration from "../components/ExamPrepration/ExamPrepration";
import CourseOffering from "../components/CourseOffering/CourseOffering";
import Wrapper from "../../../components/Wrapper/Wrapper";
import TopEducators from "../../home/topEducators/TopEducators";
import Batches from "../components/Batches/Batches";
import Testimonials from "../components/Testimonials/Testimonials";
import NewAccordian from "../../../components/Accordian/NewAccordian";
import Footer from "../components/Footer/Footer";
import examPrepare from "../../../assets/campaign-2/ugc.png";
import img1 from "../../../assets/campaign-2/1.png";
import img2 from "../../../assets/campaign-2/2.png";
import img3 from "../../../assets/campaign-2/3.png";
import img4 from "../../../assets/campaign-2/4.png";

const examPrep = {
  title: "UGC NET Exam Preparation",
  descrip:
    "Do you aspire to become a university lecturer or start enjoying the benefits of a fellowship? The UGC NET which stands for University Grants Commission National Eligibility Test can open these doors for you. Welcome to SD Campus, here we acknowledge your struggles and we are here to help you through this process. Now, neither are you studying from average teachers nor flipping through ordinary books, and with a track record like ours, your UGC NET is well within reach.",
  img: examPrepare,
};

const headerCont = {
  simpleText1: "Step into",
  simpleText2: "with SD Campus by Your Side!",
  colorText: "Bihar Civil Services ",
  img1: img1,
  img2: img2,
  img3: img3,
  img4: img4,
  text1: "In-Depth Syllabus Coverage",
  text2: "Expert-Led Classes",
  text3: "Latest Exam Pattern Focus",
  text4: "Test Performance Analysis",
  category: "UGC-NET"
};

const UGC_Net = () => {

  return (
    <>
      <div>
        <TopNav />
        <Navbar />
        <Header data={headerCont} />
        <ExamPrepration data={examPrep} />
        <CourseOffering />
        <div style={{ background: "var(--campPrimary)", marginBottom: "2rem" }}>
          <Wrapper>
            <TopEducators from="campaign2" />
          </Wrapper>
        </div>
        <Batches slug='ugc-net-exam'/>
        <Testimonials />
        <div>
          <Wrapper>
            <NewAccordian title="UGC" />
          </Wrapper>{" "}
        </div>
        <Footer />
      </div>
    </>
  );
};

export default UGC_Net;
