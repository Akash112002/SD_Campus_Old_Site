import React, { useContext, useEffect } from "react";
import "./CourseInfo.css";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import Wrapper from "../../../components/Wrapper/Wrapper";
import MultipleTabs from "../multiple_tabs/MultipleTabs";
import { useLocation } from "react-router-dom";
import { CoursesData } from "../../../context/courses/Courses";

const CourseInfo = () => {
  const location = useLocation()
  // console.log("LOCATION", location)
  const { getMyCoursesByBatchId, myCourseByBatchId } = useContext(CoursesData)
  useEffect(() => {
    // getMyCoursesByBatchId(location?.state?.id)
    getMyCoursesByBatchId(location?.state?.slug)
  }, [])
  // console.log(myCourseByBatchId)
  return (
    <>
      <Navbar />
      <Wrapper>
        <div className="courseinfo_wrapper">
          <p style={{ fontWeight: "500" }}>
            Home {">"} My Courses {">"}{" "}
            <span className="primary_color">
              {myCourseByBatchId?.batchName}
              {/* SSC Foundation Mastery Live Course */}
            </span>
          </p>

          <div className="tab_header">
            <h1> {myCourseByBatchId?.batchName}</h1>
            <div className="multiple_tab_container">
              <MultipleTabs data={myCourseByBatchId} />
            </div>
          </div>
        </div>
      </Wrapper>
      <Footer />
    </>
  );
};

export default CourseInfo;
