import React, { useContext, useEffect } from "react";
import "./Lectures.css";
import LectureVideos from "../../../../../../components/LectureVideos/LectureVideos";
import { CoursesData } from "../../../../../../context/courses/Courses";
import { useNavigate } from "react-router-dom";

const Lectures = ({ subjectData }) => {
  const { lecturesOfBatch, getLecturesOfSubject } = useContext(CoursesData)
  useEffect(() => {
    getLecturesOfSubject(subjectData?.batchSlug, subjectData?.subjectId)
  }, [])
  const navigate = useNavigate()
  if (!localStorage.getItem('isLoggedIn')) {
    navigate('/login')
  }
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
