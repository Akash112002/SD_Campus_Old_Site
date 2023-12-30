import React from "react";
import "./SubjectDetails.css";
import Navbar from "../../../../../components/Navbar/Navbar";
import Footer from "../../../../../components/Footer/Footer";
import Wrapper from "../../../../../components/Wrapper/Wrapper";
import VideoBox from "../../../../../components/YT_Video_Box/VideoBox";
import LectureVideos from "../../../../../components/LectureVideos/LectureVideos";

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
            <div className="sub_detail_upper">
              <h1>Mathematics</h1>
              <div className="search_sort">
                <select id="sort">
                  <option value="">Select</option>
                  <option value="lecturevideos">Lecture Videos</option>
                  <option value="liveclasses">Live Classes</option>
                </select>
              </div>
            </div>

            <div className="lower_videos">
              <LectureVideos />
              <LectureVideos />
              <LectureVideos />
              <LectureVideos />
              <LectureVideos />
              <LectureVideos />
            </div>
          </div>
        </Wrapper>
      </div>

      <Footer />
    </>
  );
};

export default SubjectDetails;
