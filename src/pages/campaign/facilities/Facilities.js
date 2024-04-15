import React from "react";
import "./Facilities.css";

const Facilities = () => {
  const facilities = [
    "Free Boarding and Lodging",
    "Free School Uniforms",
    "Free Textbooks , Stationery, Notebooks & School Bags",
    "Washing and Ironing of Clothes",
    "Sanitary Napkins for Girls",
    "Free Medical Expenditure",
    "Free CBSE Exam Fees",
    "Free Travel Expenditure for Students by III AC Train / AC Bus",
  ];

  const colors = [
    "rgba(10, 75, 122, 1)",
    "rgba(133, 48, 125, 1)",
    "rgba(228, 110, 48, 1)",
    "rgba(3, 148, 71, 1)",
    "rgba(189, 32, 46, 1)",
    "rgba(133, 48, 125, 1)",
    "rgba(228, 110, 48, 1)",
    "rgba(10, 75, 122, 1)",
  ];
  const bgColors = [
    "rgba(10, 75, 122, 0.08)",
    "rgba(133, 48, 125, 0.08)",
    "rgba(228, 110, 48, 0.08)",
    "rgba(3, 148, 71, 0.08)",
    "rgba(189, 32, 46, 0.08)",
    "rgba(133, 48, 125, 0.08)",
    "rgba(228, 110, 48, 0.08)",
    "rgba(10, 75, 122, 0.08)",
  ];

  return (
    <>
      <div className="facility_wrapper">
        <div className="facility_container">
          <div className="facility_upper">
            <h1>
              Jawahar Navodaya School{" "}
              <span style={{ color: "rgba(228, 110, 48, 1)" }}>Facilities</span>
            </h1>
            <p>Here is the list of facilities provided in JNV schools</p>
          </div>
          <div className="facility_lower">
            {facilities.map((item, index) => (
              <div
                className="facility_box"
                key={index}
                style={{
                  color: colors[index],
                  backgroundColor: bgColors[index],
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Facilities;
