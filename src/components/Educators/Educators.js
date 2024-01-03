import React, { useContext, useEffect, useState } from "react";
import { CoursesData } from "../../context/courses/Courses";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";

const Educators = ({ from, list }) => {
  const { staff, getAllStaff } = useContext(CoursesData);

  const [size, setSize] = useState(0);
  const [count, setCount] = useState(6);

  // console.log(staff)
  const handleClick = (to) => {
    if (to == "forward" && count <= staff?.data?.length) {
      setSize(size - 150);
      setCount(count + 1);
    } else if (to == "backward" && count > 6) {
      setSize(size + 150);
      setCount(count - 1);
    }
  };

  useEffect(() => {
    getAllStaff();
  }, []);
  return (
    <>
      <div>
        <div className="explore_heading_arrow_box">
          <KeyboardArrowLeftIcon
            fontSize="large"
            onClick={() => handleClick("backward")}
            className="explore_left_icon"
          />

          <KeyboardArrowRightIcon
            fontSize="large"
            className="explore_right_icon"
            onClick={() => handleClick("forward")}
          />
        </div>

        <div className="educators" style={{ marginTop: "3rem" }}>
          {from !== "Course Details"
            ? staff?.data?.map((item, index) => (
                <div
                  className="educator_profile"
                  key={index}
                  style={{
                    translate: `${size}px 0px`,
                    transition: "all 1s",
                  }}
                >
                  <img src={item.profilePhoto} alt="profile" />
                  <div className="details">
                    <p className="name">{item.FullName}</p>
                    {/* <p className="std_count">10 Selections</p>
                <p className="sub">
                  {item.subject.toString().slice(0, 29)}{" "}
                  {item.subject.toString()?.length > 30 ? "..." : ""}
                </p> */}
                  </div>
                </div>
              ))
            : list?.map((item, index) => (
                <div
                  className="educator_profile"
                  key={index}
                  style={{
                    translate: `${size}px 0px`,
                    transition: "all 1s",
                  }}
                >
                  <img
                    src={item.profilePhoto}
                    alt="profile"
                    style={{ height: "10rem" }}
                  />
                  <div className="details">
                    <p className="name">{item.name}</p>
                    {/* <p className="std_count">10 Selections</p>
                <p className="sub">
                  {item.subject.toString().slice(0, 29)}{" "}
                  {item.subject.toString()?.length > 30 ? "..." : ""}
                </p> */}
                  </div>
                </div>
              ))}
        </div>
      </div>
    </>
  );
};

export default Educators;
