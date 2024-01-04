import React from "react";
import "./SubjectDetails.css";
import Navbar from "../../../../../components/Navbar/Navbar";
import Footer from "../../../../../components/Footer/Footer";
import Wrapper from "../../../../../components/Wrapper/Wrapper";

import SubjectTabs from "./subject_tabs/SubjectTabs";

const SubjectDetails = () => {
  return (
    <>
      <Navbar />
      <div className="sub_detail_wrapper">
        <Wrapper>
          <p style={{ fontWeight: "500", marginBottom: "1.5rem" }}>
            Home {">"} My Courses {">"} SSC Foundation Mastery Live Course {">"}{" "}
            <span className="primary_color">Mathematics</span>
          </p>

          <div className="sub_detail_container">
            <div className="tab_header">
              <h1>Mathematics</h1>
              <div className="multiple_tab_container">
                <SubjectTabs />
              </div>
            </div>
          </div>
        </Wrapper>
      </div>

      <Footer />
    </>
  );
};

export default SubjectDetails;
