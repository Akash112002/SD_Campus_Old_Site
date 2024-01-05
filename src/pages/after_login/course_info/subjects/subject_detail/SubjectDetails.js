import React from "react";
import "./SubjectDetails.css";
import Navbar from "../../../../../components/Navbar/Navbar";
import Footer from "../../../../../components/Footer/Footer";
import Wrapper from "../../../../../components/Wrapper/Wrapper";

import SubjectTabs from "./subject_tabs/SubjectTabs";
import { useLocation } from "react-router-dom";

const SubjectDetails = () => {

  const location = useLocation()
  return (
    <>
      <Navbar />
      <div className="sub_detail_wrapper">
        <Wrapper>
          <p style={{ fontWeight: "500", marginBottom: "1.5rem" }}>
            Home {">"} My Courses {">"}{location?.state?.batchName} {">"}{" "}
            <span className="primary_color">{location?.state?.subjectName}</span>
          </p>

          <div className="sub_detail_container">
            <div className="tab_header">
              <h1>{location?.state?.subjectName}</h1>
              <div className="multiple_tab_container">
                <SubjectTabs subjectData={location?.state}  />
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
