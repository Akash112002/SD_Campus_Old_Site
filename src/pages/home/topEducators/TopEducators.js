import React, { useContext, useEffect } from "react";
import "./TopEducators.css";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import { CoursesData } from "../../../context/courses/Courses";

const TopEducators = () => {
  const { staff, getAllStaff } = useContext(CoursesData);
  useEffect(() => {
    getAllStaff();
  }, []);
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
