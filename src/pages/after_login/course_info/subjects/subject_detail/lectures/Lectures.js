import React, { useContext, useEffect } from "react";
import "./Lectures.css";
import LectureVideos from "../../../../../../components/LectureVideos/LectureVideos";
import { CoursesData } from "../../../../../../context/courses/Courses";

const Lectures = ({ subjectData }) => {
  const { lecturesOfBatch, getLecturesOfSubject } = useContext(CoursesData)
  useEffect(() => {
    getLecturesOfSubject(subjectData?.batchSlug, subjectData?.subjectId)
  }, [])
  return (
    <>
      <div className="lower_videos">
        <LectureVideos lecturesOfBatch={lecturesOfBatch} batchSlug={subjectData?.batchSlug} />
        {/* <LectureVideos />
        <LectureVideos />
        <LectureVideos />
        <LectureVideos />
        <LectureVideos /> */}
      </div>
    </>
  );
};

export default Lectures;
