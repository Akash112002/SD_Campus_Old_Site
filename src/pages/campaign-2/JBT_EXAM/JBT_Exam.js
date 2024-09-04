import React from "react";
import TopNav from "../components/TopNav/TopNav";
import Navbar from "../components/Navbar/Navbar";
import ExamPrepration from "../components/ExamPrepration/ExamPrepration";
import CourseOffering from "../components/CourseOffering/CourseOffering";
import Wrapper from "../../../components/Wrapper/Wrapper";
import TopEducators from "../../home/topEducators/TopEducators";
import Batches from "../components/Batches/Batches";
import Testimonials from "../components/Testimonials/Testimonials";
import NewAccordian from "../../../components/Accordian/NewAccordian";
import Footer from "../components/Footer/Footer";
import Header from "../components/Header/Header";
import examPrepare from "../../../assets/campaign-2/jbt.png";
import img1 from "../../../assets/campaign-2/5.png";
import img2 from "../../../assets/campaign-2/6.png";
import img3 from "../../../assets/campaign-2/7.png";
import { useParams } from "react-router-dom";

const examPrep = {
  title: "BPSC Examination Preparation",
  descrip:
    "At SD Campus, we respect your desire to achieve your goal of passing the BPSC (Bihar Public Service Commission) exams such as BPSC TRT 4.0 or BPSC 4.0 exams. We offer elaborate and systematically planned courses that help you to prepare for BPSC and ensure your selection in Bihar civil services. If this is your first time or if you merely want to level up your preparation, SD Campus is always by your side.",
  img: examPrepare,
};

const headerCont = {
  simpleText1: "Your Path to a",
  simpleText2: "starts here",
  colorText: "teaching carrier",
  img1: img1,
  img2: img3,
  img3: img2,
  text1: "Regular Doubt Solving Sessions",
  text2: "Personalized Attention",
  text3: "Free Study Material",
  category: "JBT"
};

const JBT_Exam = () => {
  const { slug } = useParams();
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
        <Batches slug='tet-online-coaching' subCategorySlug="chandigarh-jbt"/>
        <Testimonials />
        <div>
          <Wrapper>
            <NewAccordian title="JBT" />
          </Wrapper>{" "}
        </div>
        <Footer />
      </div>
    </>
  );
};

export default JBT_Exam;
