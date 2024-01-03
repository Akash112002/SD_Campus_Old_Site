import React from "react";
import "./Lectures.css";
import LectureVideos from "../../../../../../components/LectureVideos/LectureVideos";

const Lectures = () => {
  return (
    <>
      <div className="lower_videos">
        <LectureVideos />
        <LectureVideos />
        <LectureVideos />
        <LectureVideos />
        <LectureVideos />
        <LectureVideos />
      </div>
    </>
  );
};

export default Lectures;
