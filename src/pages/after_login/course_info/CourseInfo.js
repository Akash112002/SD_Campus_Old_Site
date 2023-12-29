import React from "react";
import "./CourseInfo.css";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import Wrapper from "../../../components/Wrapper/Wrapper";
import MultipleTabs from "../multiple_tabs/MultipleTabs";

const CourseInfo = () => {
  return (
    <>
      <Navbar />
      <Wrapper>
        <div className="courseinfo_wrapper">
          <p style={{ fontWeight: "500" }}>
            Home {">"} My Courses {">"}{" "}
            <span className="primary_color">
              SSC Foundation Mastery Live Course
            </span>
          </p>

          <div className="tab_header">
            <h1>SSC Foundation Mastery Live Course</h1>
            <div className="multiple_tab_container">
              <MultipleTabs />
            </div>
          </div>
        </div>
      </Wrapper>
      <Footer />
    </>
  );
};

export default CourseInfo;
