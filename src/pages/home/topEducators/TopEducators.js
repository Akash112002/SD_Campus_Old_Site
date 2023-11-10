import React, { useContext, useEffect } from "react";
import "./TopEducators.css";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import aruna_mam from "../../../assets/profilepic/aruna_mam.png";
import agar_sir from "../../../assets/profilepic/agar_sir.png";
import niharika_mam from "../../../assets/profilepic/niharika_mam.png";
import mohit_sir from "../../../assets/profilepic/mohit_sir.png";
import ruchi_mam from "../../../assets/profilepic/ruchi_mam.png";
import sanjay_sir from "../../../assets/profilepic/sanjay_sir.png";
import { CoursesData } from "../../../context/courses/Courses";

const TopEducators = () => {
  const educators = [
    {
      educator_name: "Aruna Mam",
      profile: aruna_mam,
      students_count: "50000+ Students Taught",
      subject: "Subject Name",
    },
    {
      educator_name: "Agar Sir",
      profile: agar_sir,
      students_count: "20000+ Students Taught",
      subject: "Subject Name",
    },
    {
      educator_name: "Niharika Mam",
      profile: niharika_mam,
      students_count: "35000+ Students Taught",
      subject: "Subject Name",
    },
    {
      educator_name: "Mohit Sir",
      profile: mohit_sir,
      students_count: "40000+ Students Taught",
      subject: "Subject Name",
    },
    {
      educator_name: "Ruchi Mam",
      profile: ruchi_mam,
      students_count: "30000+ Students Taught",
      subject: "Subject Name",
    },
    {
      educator_name: "Sanjay Sir",
      profile: sanjay_sir,
      students_count: "20000+ Students Taught",
      subject: "Subject Name",
    },
  ];
  const { staff, getAllStaff } = useContext(CoursesData)
  useEffect(() => {
    getAllStaff();
  }, [])
  // console.log('line55', staff)
  return (
    <>
      <div className="top_educators_wrapper">
        <h1>
          India's top <span className="primary_color">educators</span> to learn
          from
        </h1>
        <div className="keys">
          <p>
            <TaskAltIcon style={{ color: "  #9603f2" }} />
            Proven history of delivering results
          </p>
          <p>
            <TaskAltIcon style={{ color: "  #9603f2" }} />
            Mentored past rankers
          </p>
          <p>
            <TaskAltIcon style={{ color: "  #9603f2" }} />
            Unique style of teaching
          </p>
        </div>
        <div className="educators">
          {/* {educators.map((item, index) => ( */}
          {staff?.data?.map((item, index) => (
            <div className="educator_profile" key={index}>
              <img src={item.profilePhoto} alt="profile" />
              <div className="details">
                <p className="name">{item.FullName}</p>
                <p className="std_count">10</p>
                <p className="sub">
                  {item.subject.toString().slice(0, 29)}{" "}
                  {item.subject.toString()?.length > 30 ? "..." : ""}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default TopEducators;
