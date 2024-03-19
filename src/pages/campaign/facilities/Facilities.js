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

  return (
    <>
      <div className="facility_wrapper">
        <div className="facility_container">
          <div className="facility_upper">
            <h1>
              Jawahar Navodaya School{" "}
              <span style={{ color: "var(--secondaryColor)" }}>Facilities</span>
            </h1>
            <p>Here is the list of facilities provided in JNV schools</p>
          </div>
          <div className="facility_lower">
            {facilities.map((item, index) => (
              <div className="facility_box" key={index}>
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
