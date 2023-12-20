import React from "react";
import "./Course_Exam_Box.css";
import poster1 from "../../assets/courses/poster1.png";
import poster2 from "../../assets/courses/poster2.png";
import { IoCalendarOutline } from "react-icons/io5";
import { IoMdStarOutline } from "react-icons/io";

const Course_Exam_Box = () => {
  const quality_courses = [
    {
      img: poster1,
      title: "SSC Foundation Mastery - Live Course",
      start_date: "20 Sep 2023",
      end_date: "26 Nov 2023",
      duration: "6 Months",
      real_price: "2,999",
      sell_price: "1,999",
      discount: "15% OFF",
    },
    {
      img: poster2,
      title: "SSC Foundation Mastery - Live Course",
      start_date: "20 Sep 2023",
      end_date: "26 Nov 2023",
      duration: "6 Months",
      real_price: "2,999",
      sell_price: "1,999",
      discount: "15% OFF",
    },

    {
      img: poster1,
      title: "SSC Foundation Mastery - Live Course",
      start_date: "20 Sep 2023",
      end_date: "26 Nov 2023",
      duration: "6 Months",
      real_price: "2,999",
      sell_price: "1,999",
      discount: "15% OFF",
    },
    {
      img: poster2,
      title: "SSC Foundation Mastery - Live Course",
      start_date: "20 Sep 2023",
      end_date: "26 Nov 2023",
      duration: "6 Months",
      real_price: "2,999",
      sell_price: "1,999",
      discount: "15% OFF",
    },
  ];

  return (
    <>
      <div className="quality_courses">
        {quality_courses.map((item, index) => (
          <div className="quality_course_box" key={index}>
            <img src={item.img} alt="posterImg" />
            <div className="course_box_description">
              <h1>{item.title}</h1>
              <p>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                >
                  <IoCalendarOutline />

                  <span>
                    Start on{" "}
                    <span style={{ fontWeight: "600", color: "#000" }}>
                      {item.start_date}
                    </span>{" "}
                    | End on{" "}
                    <span style={{ fontWeight: "600", color: "#000" }}>
                      {item.end_date}
                    </span>
                  </span>
                </span>{" "}
              </p>

              <p className="course_duration">
                <IoMdStarOutline /> COURSE DURATION :
                <span style={{ fontWeight: "600", color: "#000" }}>
                  {item.duration}
                </span>
              </p>
              <p className="price_discount">
                <p className="course_price">
                  ₹ {item.sell_price}{" "}
                  <span>
                    <del>{item.real_price}</del>
                  </span>
                </p>
                <p className="course_discount">({item.discount})</p>
              </p>
            </div>
            <div className="courses_btns">
              <button className="explore_now">Explore Now</button>
              <button className="buy_now">Buy Now</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Course_Exam_Box;
