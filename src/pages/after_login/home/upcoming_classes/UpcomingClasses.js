import React from "react";
import "./UpcomingClasses.css";
import { IoMdTime } from "react-icons/io";
import { CiCalendarDate } from "react-icons/ci";

const UpcomingClasses = () => {
  return (
    <>
      <div className="upcoming_classes_wrapper">
        <div className="upcoming_classes">
          <h1>Upcoming Classes Classes</h1>
          <p style={{ border: "1px solid #dfdfdf" }}></p>

          <div className="upcoming_classes_container">
            {/* {upcomingClasses?.map((item, index) => (
              <div className="upcoming_class_box" key={index}>
                <div>
                  <img
                    src={item.banner}
                    style={{ width: "150px", height: "100%" }}
                    alt="img"
                  />
                </div>
                <div className="class_descrip">
                  <h2>{item.lecture_title}</h2>
                  <p>
                    <IoMdTime className="class_timimg_icon" />
                    {item.starting_date?.split(" ")[1]} to{" "}
                    {item?.ending_date?.split(" ")[1]}
                  </p>
                  <p>
                    <CiCalendarDate />
                    08-10-2022
                  </p>
                </div>
              </div>
            ))} */}
          </div>
        </div>
      </div>
    </>
  );
};

export default UpcomingClasses;
