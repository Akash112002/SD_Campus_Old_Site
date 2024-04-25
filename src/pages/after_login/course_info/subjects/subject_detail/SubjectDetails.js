import React from "react";
import "./SubjectDetails.css";
import Navbar from "../../../../../components/Navbar/Navbar";
import Footer from "../../../../../components/Footer/Footer";
import Wrapper from "../../../../../components/Wrapper/Wrapper";

import SubjectTabs from "./subject_tabs/SubjectTabs";
import { useLocation, useNavigate } from "react-router-dom";
import SideBar from "../../../../../components/Sidebar/SideBar";

const SubjectDetails = ({ from }) => {
  const location = useLocation();
  const navigate = useNavigate();
  if (!localStorage.getItem("isLoggedIn")) {
    navigate("/login");
  }
  return (
    <>
      {from !== "after-login" && <Navbar />}
      {/* <SideBar /> */}
      <div className="sub_detail_wrapper">
        <Wrapper>
          {/* <p style={{ fontWeight: "500", marginBottom: "1.5rem" }}>
            <span style={{ cursor: 'pointer' }} onClick={() => {
              if (from == 'after-login') { navigate('/learning') }
              else {
                navigate('/')
              }
            }}>Home</span> {">"}  <span style={{ cursor: 'pointer' }} onClick={() => {
              if (from == 'after-login') { navigate('/learning/course-details/0') }
              else {
                navigate('/my-courses')
              }
            }}>My Courses</span> {">"} <span style={{ cursor: 'pointer' }} onClick={() => {
              if (from == 'after-login') { navigate(`/learning/my-courses/${location?.state?.batchSlug}`) }
              else { navigate(`/my-courses/${location?.state?.batchSlug}`) }
            }}>{location?.state?.batchName} </span>{">"}{" "}
            <span className="primary_color">{location?.state?.subjectName}</span>
          </p> */}

          <div className="sub_detail_container">
            <div className="tab_header">
              <h1>{location?.state?.subjectName}</h1>
              <div className="multiple_tab_container">
                <SubjectTabs from={from} subjectData={location?.state} />
              </div>
            </div>
          </div>
        </Wrapper>
      </div>

      {from !== "after-login" && <Footer />}
    </>
  );
};

export default SubjectDetails;
