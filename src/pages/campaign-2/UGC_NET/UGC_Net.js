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
import teachersUGC from "../../../assets/campaign-2/UGC-Net-Teacher.png";

const examPrep = {
  title: "UGC NET Exam Preparation",
  descrip:
    "Do you aspire to become a university lecturer or start enjoying the benefits of a fellowship? The UGC NET which stands for University Grants Commission National Eligibility Test can open these doors for you. Welcome to SD Campus, here we acknowledge your struggles and we are here to help you through this process. Now, neither are you studying from average teachers nor flipping through ordinary books, and with a track record like ours, your UGC NET is well within reach.",
  img: examPrepare,
};

const headerCont = {
  simpleText1: " UGC NET Success is Just",
  colorText: "One Step Away ",
  img1: img1,
  img2: img2,
  img3: img3,
  img4: img4,
  text1: "In-Depth Syllabus Coverage",
  text2: "Expert-Led Classes",
  text3: "Latest Exam Pattern Focus",
  text4: "Test Performance Analysis",
  category: "UGC-NET",
};

const testiDetails = [
  {
    comment:
      "I was struggling with Paper 1, but SD Campus's detailed and easy-to-understand classes made all the difference. The regular quizzes and mock tests gave me the confidence I needed. I highly recommend SD Campus to all UGC NET aspirants!",
    username: "Varun Mehta",
  },
  {
    comment:
      "The flexibility of learning at SD Campus suited my busy schedule perfectly. The recorded lectures were a lifesaver, and the comprehensive study material covered every aspect of the syllabus. I'm grateful to SD Campus for helping me achieve my dream!",
    username: "Sameeksha Singh",
  },
  {
    comment:
      "The expert faculty at SD Campus not only taught the concepts but also motivated me throughout my preparation. The personalized feedback after each mock test was incredibly beneficial. Clearing the UGC NET exam wouldn't have been possible without SD Campus!      ",
    username: "Satish Nair",
  },
  {
    comment:
      "SD Campus gave me the confidence and knowledge I needed to crack the UGC NET exam. The study material was top-notch, and the support from the faculty was exceptional. I owe my success to SD Campus!",
    username: "Neha Verma",
  },
];

const topNav = { title: "For UGC NET Examination" };

const img = { img: teachersUGC };

const UGC_Net = () => {
  return (
    <>
      <div>
        {/* <TopNav data={topNav} /> */}
        <Navbar />
        <Header data={headerCont} img={img} />
        <CourseOffering />
        <ExamPrepration data={examPrep} />

        <div style={{ background: "var(--campPrimary)", marginBottom: "2rem" }}>
          <Wrapper>
            <TopEducators from="campaign2" />
          </Wrapper>
        </div>
        <Batches slug="ugc-net-exam" />
        <Testimonials data={testiDetails} />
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
